import os
import random
from PIL import Image, ImageDraw

def create_yolo_dataset(base_dir, num_train, num_val):
    # Ensure directories exist
    os.makedirs(f"{base_dir}/images/train", exist_ok=True)
    os.makedirs(f"{base_dir}/labels/train", exist_ok=True)
    os.makedirs(f"{base_dir}/images/val", exist_ok=True)
    os.makedirs(f"{base_dir}/labels/val", exist_ok=True)

    classes = ['Caries', 'Gingivitis', 'Periodontitis', 'Plaque']

    def generate_image(split, idx):
        img_size = 128
        img = Image.new('RGB', (img_size, img_size), color=(255, 255, 255))
        draw = ImageDraw.Draw(img)
        
        # Determine number of 'diseases' (shapes) per synthetic image
        num_objects = random.randint(0, 3)
        labels = []
        
        for _ in range(num_objects):
            cls_id = random.randint(0, len(classes) - 1)
            
            # Create a random bounding box
            w, h = random.randint(20, 50), random.randint(20, 50)
            x_center = random.randint(w//2, img_size - w//2)
            y_center = random.randint(h//2, img_size - h//2)
            
            x1 = x_center - w//2
            y1 = y_center - h//2
            x2 = x_center + w//2
            y2 = y_center + h//2
            
            # Simple color shapes for synthetic 'diseases'
            colors = ['red', 'green', 'blue', 'orange']
            draw.rectangle([x1, y1, x2, y2], outline=colors[cls_id], width=3)
            
            # Format: class x_center y_center width height (normalized 0-1)
            n_x = x_center / img_size
            n_y = y_center / img_size
            n_w = w / img_size
            n_h = h / img_size
            
            labels.append(f"{cls_id} {n_x:.4f} {n_y:.4f} {n_w:.4f} {n_h:.4f}")
            
        img_name = f"{split}_{idx}.jpg"
        img.save(f"{base_dir}/images/{split}/{img_name}")
        
        with open(f"{base_dir}/labels/{split}/{img_name.replace('.jpg', '.txt')}", "w") as f:
            if labels:
                f.write("\n".join(labels))

    print(f"Generating {num_train} training images...")
    for i in range(num_train):
        generate_image('train', i)
        
    print(f"Generating {num_val} validation images...")
    for i in range(num_val):
        generate_image('val', i)

    # Create YAML dataset config required by YOLO
    yaml_path = os.path.abspath(f"{base_dir}/dental_data.yaml")
    yaml_content = f"""
path: {os.path.abspath(base_dir)}
train: images/train
val: images/val

names:
  0: Caries
  1: Gingivitis
  2: Periodontitis
  3: Plaque
"""
    with open(yaml_path, "w") as f:
        f.write(yaml_content.strip())
        
    print(f"Synthetic Dataset created. Config saved at {yaml_path}")
    return yaml_path

if __name__ == "__main__":
    create_yolo_dataset("dental_dataset", num_train=50, num_val=10)
