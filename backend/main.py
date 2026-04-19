from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import numpy as np
from PIL import Image
import io
import os
import base64

# TensorFlow/Keras imports (handle if not installed)
try:
    import tensorflow as tf
    from tensorflow.keras.models import load_model
    from tensorflow.keras.preprocessing.image import img_to_array
except ImportError:
    tf = None

app = FastAPI(title="Brain Tumor Detection API")

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with your frontend URL
    allow_methods=["*"],
    allow_headers=["*"],
)

# Paths
UNET_MODEL_PATH = "brain_tumor_unet.keras"
CLASSIFIER_MODEL_PATH = "brain_tumor_classifier.keras"

# Load models safely
unet_model = None
classifier_model = None

# Classification labels
CLASS_LABELS = ['Glioma', 'Meningioma', 'No Tumor', 'Pituitary']

if tf:
    if os.path.exists(UNET_MODEL_PATH):
        try:
            unet_model = load_model(UNET_MODEL_PATH, compile=False)
            print(f"Loaded segmentation model from {UNET_MODEL_PATH}")
        except Exception as e:
            print(f"Error loading U-Net model: {e}")
    
    if os.path.exists(CLASSIFIER_MODEL_PATH):
        try:
            classifier_model = load_model(CLASSIFIER_MODEL_PATH, compile=False)
            print(f"Loaded classifier model from {CLASSIFIER_MODEL_PATH}")
        except Exception as e:
            print(f"Error loading classifier model: {e}")

@app.get("/")
async def root():
    return {"message": "Brain Tumor Analysis API (Dual Model Mode)"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not unet_model and not classifier_model:
        return {
            "prediction": "Models Not Found",
            "confidence": 0,
            "status": "Error: Both models are missing from the server."
        }

    try:
        contents = await file.read()
        pil_image = Image.open(io.BytesIO(contents))
        
        results = {
            "status": "Success",
            "prediction": "Unknown",
            "confidence": 0.0,
            "segmentation_mask": None,
            "pixel_count": 0,
            "classification_results": {}
        }

        # --- 1. CLASSIFICATION (MobileNetV2) ---
        if classifier_model:
            # Preprocess for Classifier (224, 224, 3)
            cls_image = pil_image.convert('RGB').resize((224, 224))
            cls_array = img_to_array(cls_image) / 255.0
            cls_array = np.expand_dims(cls_array, axis=0)
            
            predictions = classifier_model.predict(cls_array)[0]
            top_idx = np.argmax(predictions)
            
            results["prediction"] = CLASS_LABELS[top_idx]
            results["confidence"] = float(predictions[top_idx])
            results["classification_results"] = {
                CLASS_LABELS[i]: float(predictions[i]) for i in range(len(CLASS_LABELS))
            }

        # --- 2. SEGMENTATION (U-Net) ---
        if unet_model:
            # Preprocess for UNet (128, 128, 1)
            unet_image = pil_image.convert('L').resize((128, 128))
            img_array = img_to_array(unet_image) / 255.0
            img_array = np.expand_dims(img_array, axis=0)

            # Inference
            raw_mask = unet_model.predict(img_array)[0] # Shape (128, 128, 1)
            
            # Binary conversion
            binary_mask = (raw_mask > 0.5).astype(np.uint8)
            pixel_count = np.sum(binary_mask)
            results["pixel_count"] = int(pixel_count)

            # --- Segmentation Mask Generation for Frontend Overlay ---
            mask_255 = (binary_mask * 255).astype(np.uint8)
            mask_img = Image.fromarray(mask_255.squeeze(), mode='L')
            
            # RGB Red overlay with Alpha
            colored_mask = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
            pixels = colored_mask.load()
            mask_pixels = mask_img.load()
            
            # Rose-600 color (225, 29, 72) with 70% opacity for detection
            for y in range(128):
                for x in range(128):
                    if mask_pixels[x, y] > 127:
                        pixels[x, y] = (225, 29, 72, 180) 
            
            buffered = io.BytesIO()
            colored_mask.save(buffered, format="PNG")
            results["segmentation_mask"] = base64.b64encode(buffered.getvalue()).decode('utf-8')

            # Override prediction if segmentation is very strong but classifier missed it (optional, but keep classifier as primary)
            if results["prediction"] == "No Tumor" and pixel_count > 50:
                 # If segmentation finds a large mass but classifier says "No Tumor", 
                 # we could flag it, but let's trust the classifier's class labels for now 
                 # and just show the mask.
                 pass

        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/enhance")
async def enhance(file: UploadFile = File(...)):
    """
    Placeholder for CycleGAN enhancement.
    For now, it returns a slightly sharpened/contrasted version of the image.
    """
    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert('RGB')
        
        # Real CycleGAN inference would go here:
        # enhanced_image = cyclegan_generator.predict(image)
        
        # Simple PIL enhancement as placeholder
        from PIL import ImageEnhance
        enhancer = ImageEnhance.Contrast(image)
        enhanced_image = enhancer.enhance(1.5)
        
        # Convert back to bytes
        buf = io.BytesIO()
        enhanced_image.save(buf, format="PNG")
        buf.seek(0)
        
        from fastapi.responses import Response
        return Response(content=buf.getvalue(), media_type="image/png")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
