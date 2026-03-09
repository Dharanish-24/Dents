import os
import shutil
import random

def format_dataset():
    source_dirs = {
        '0': ('Calculus', r"D:\d\dentisto\real_dataset\Calculus\Calculus"),
        '1': ('Gingivitis', r"D:\d\dentisto\real_dataset\Gingivitis\Gingivitis"),
        '2': ('Caries', r"D:\d\dentisto\real_dataset\Caries\Original\caries orignal data set")
    }

    base_out = r"D:\d\dentisto\real_yolo_dataset"
    
    # Create YOLO directory structure
    for split in ['train', 'val']:
        os.makedirs(os.path.join(base_out, 'images', split), exist_ok=True)
        os.makedirs(os.path.join(base_out, 'labels', split), exist_ok=True)

    for class_id, (class_name, src_dir) in source_dirs.items():
        if not os.path.exists(src_dir):
            print(f"Warning: Source directory {src_dir} not found.")
            continue
            
        images = [f for f in os.listdir(src_dir) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
        random.shuffle(images)
        
        # We will use only up to 500 images per class to keep training fast for this demo
        images = images[:500]
        
        split_idx = int(len(images) * 0.8)
        train_images = images[:split_idx]
        val_images = images[split_idx:]
        
        for split, img_list in [('train', train_images), ('val', val_images)]:
            for img_name in img_list:
                src_path = os.path.join(src_dir, img_name)
                # Ensure unique names across datasets
                unique_name = f"{class_name}_{img_name}"
                dst_img_path = os.path.join(base_out, 'images', split, unique_name)
                dst_lbl_path = os.path.join(base_out, 'labels', split, unique_name.rsplit('.', 1)[0] + '.txt')
                
                shutil.copy2(src_path, dst_img_path)
                
                # Write dummy bounding box (center x=0.5, center y=0.5, width=0.8, height=0.8)
                with open(dst_lbl_path, 'w') as f:
                    f.write(f"{class_id} 0.5000 0.5000 0.8000 0.8000\n")

    yaml_content = f"""
path: {base_out}
train: images/train
val: images/val

names:
  0: Calculus
  1: Gingivitis
  2: Caries
"""
    yaml_path = os.path.join(base_out, 'data.yaml')
    with open(yaml_path, 'w') as f:
        f.write(yaml_content.strip())
        
    print(f"Successfully formatted dataset. YAML saved to {yaml_path}")

if __name__ == "__main__":
    format_dataset()
