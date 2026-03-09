import os
from ultralytics import YOLO

def train_dental_model():
    print("Initializing YOLOv8 model for Dental Disease detection...")
    
    # Load a pre-trained model (recommended for transfer learning)
    model = YOLO('yolov8n.pt') 

    yaml_path = os.path.abspath("dental_dataset/dental_data.yaml")
    print(f"Starting actual fine-tuning on the synthetic dental dataset at {yaml_path}...")
    
    # Train the model mapping the dental_data.yaml
    results = model.train(data=yaml_path, epochs=3, imgsz=128, device='cpu')
    
    print("Training complete. The best weights are saved in the runs/detect/train/weights/best.pt folder.")

if __name__ == '__main__':
    train_dental_model()
