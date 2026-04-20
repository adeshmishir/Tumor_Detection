import os
import numpy as np
from PIL import Image
import tensorflow as tf
from tensorflow.keras.preprocessing.image import img_to_array
from tensorflow.keras.models import load_model

# Constants
RESOLUTION = (128, 128)
CLASS_LABELS = ['Glioma', 'Meningioma', 'No Tumor', 'Pituitary']

def run_test(image_path, unet, classifier):
    print(f"\n--- Testing Image: {image_path} ---")
    if not os.path.exists(image_path):
        print("Error: File not found.")
        return

    # Preprocess
    img = Image.open(image_path).convert('L').resize(RESOLUTION)
    img_array = img_to_array(img) / 255.0
    input_data = np.expand_dims(img_array, axis=0)

    # 1. U-Net Result
    raw_mask = unet.predict(input_data, verbose=0)[0]
    max_unet_prob = np.max(raw_mask)
    pixel_count = np.sum(raw_mask > 0.5)
    
    print(f"U-Net Highlights:")
    print(f"  - Peak Probability: {max_unet_prob:.4f}")
    print(f"  - Pixel Count (>0.5): {pixel_count}")

    # 2. Classifier Result
    cls_preds = classifier.predict(input_data, verbose=0)[0]
    top_idx = np.argmax(cls_preds)
    
    print(f"Classification Results:")
    print(f"  - Top Prediction: {CLASS_LABELS[top_idx]} ({cls_preds[top_idx]*100:.2f}%)")
    for i, label in enumerate(CLASS_LABELS):
        print(f"    * {label}: {cls_preds[i]*100:.2f}%")

if __name__ == "__main__":
    print("Loading models...")
    unet = load_model('brain_tumor_unet.keras', compile=False)
    classifier = load_model('brain_tumor_classifier.keras', compile=False)
    
    # Test images
    run_test('2 no.jpeg', unet, classifier)
    run_test('yes.png', unet, classifier)
