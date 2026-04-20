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

# Global models and metadata
unet_model = None
classifier_model = None

# Metadata for U-Net
U_TARGET_SIZE = (224, 224)
U_TARGET_CHANNELS = 1

# Metadata for Classifier
C_TARGET_SIZE = (224, 224)
C_TARGET_CHANNELS = 1

CLASS_LABELS = ['Glioma', 'Meningioma', 'No Tumor', 'Pituitary']

if tf:
    if os.path.exists(UNET_MODEL_PATH):
        try:
            unet_model = load_model(UNET_MODEL_PATH, compile=False)
            print(f"Loaded segmentation model from {UNET_MODEL_PATH}")
            shape = unet_model.input_shape
            h, w = shape[1], shape[2]
            c = shape[3] if len(shape) > 3 else 1
            U_TARGET_SIZE = (w if w else 224, h if h else 224)
            U_TARGET_CHANNELS = c if c else 1
            print(f"U-Net Detected: {U_TARGET_SIZE} with {U_TARGET_CHANNELS} channels")
        except Exception as e:
            print(f"Error loading U-Net model: {e}")

    if os.path.exists(CLASSIFIER_MODEL_PATH):
        try:
            classifier_model = load_model(CLASSIFIER_MODEL_PATH, compile=False)
            print(f"Loaded classifier model from {CLASSIFIER_MODEL_PATH}")
            shape = classifier_model.input_shape
            h, w = shape[1], shape[2]
            c = shape[3] if len(shape) > 3 else 1
            C_TARGET_SIZE = (w if w else 224, h if h else 224)
            C_TARGET_CHANNELS = c if c else 1
            print(f"Classifier Detected: {C_TARGET_SIZE} with {C_TARGET_CHANNELS} channels")
        except Exception as e:
            print(f"Error loading classifier model: {e}")

@app.get("/")
async def root():
    return {"message": "Brain Tumor Analysis API (Tiered Dual Mode)"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not unet_model:
        return {"prediction": "Model Not Found", "confidence": 0}

    try:
        contents = await file.read()
        pil_image = Image.open(io.BytesIO(contents))
        
        results = {
            "status": "Success",
            "prediction": "NO",
            "confidence": 0.0,
            "pixel_count": 0,
            "segmentation_mask": None
        }

        # --- U-NET DETECTION ---
        mode = 'L' if U_TARGET_CHANNELS == 1 else 'RGB'
        unet_image = pil_image.convert(mode).resize(U_TARGET_SIZE)
        img_array = img_to_array(unet_image) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        raw_mask = unet_model.predict(img_array)[0]
        binary_mask = (raw_mask > 0.5).astype(np.uint8)
        pixel_count = np.sum(binary_mask)
        results["pixel_count"] = int(pixel_count)
        
        if pixel_count > 200:
            results["prediction"] = "YES"
            results["confidence"] = float(np.max(raw_mask))
        else:
            results["prediction"] = "NO"
            results["confidence"] = 1.0 - float(np.max(raw_mask))

        mask_255 = (binary_mask * 255).astype(np.uint8)
        mask_img = Image.fromarray(mask_255.squeeze(), mode='L').resize((128, 128))
        colored_mask = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
        pixels = colored_mask.load()
        mask_pixels = mask_img.load()
        for y in range(128):
            for x in range(128):
                if mask_pixels[x, y] > 127:
                    pixels[x, y] = (225, 29, 72, 180) 
        
        buffered = io.BytesIO()
        colored_mask.save(buffered, format="PNG")
        results["segmentation_mask"] = base64.b64encode(buffered.getvalue()).decode('utf-8')

        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/classify")
async def classify(file: UploadFile = File(...)):
    if not classifier_model:
        return {"error": "Classifier model not found"}

    try:
        contents = await file.read()
        pil_image = Image.open(io.BytesIO(contents))
        
        # Classifier Preprocessing
        mode = 'L' if C_TARGET_CHANNELS == 1 else 'RGB'
        cls_image = pil_image.convert(mode).resize(C_TARGET_SIZE)
        cls_array = img_to_array(cls_image) / 255.0
        cls_array = np.expand_dims(cls_array, axis=0)
        
        predictions = classifier_model.predict(cls_array)[0]
        top_idx = np.argmax(predictions)
        
        return {
            "status": "Success",
            "prediction": CLASS_LABELS[top_idx],
            "confidence": float(predictions[top_idx]),
            "results": {CLASS_LABELS[i]: float(predictions[i]) for i in range(len(CLASS_LABELS))}
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/enhance")
async def enhance(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert('RGB')
        from PIL import ImageEnhance
        enhancer = ImageEnhance.Contrast(image)
        enhanced_image = enhancer.enhance(1.5)
        buf = io.BytesIO()
        enhanced_image.save(buf, format="PNG")
        buf.seek(0)
        from fastapi.responses import Response
        return Response(content=buf.getvalue(), media_type="image/png")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
