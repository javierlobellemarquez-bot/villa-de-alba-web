import os
import shutil
import glob

base_dir = r"c:\Users\a\Desktop\Fotos Villa de alba"
assets_img_dir = os.path.join(base_dir, "assets", "images")
folders = ["exterior", "piscina", "cocina", "salon", "dormitorios", "banos", "recreo", "parque_infantil", "otros"]

for f in folders:
    os.makedirs(os.path.join(assets_img_dir, f), exist_ok=True)

moved_files = {f: [] for f in folders}

extensions = ["*.jpg", "*.jpeg", "*.png", "*.webp"]
files = []
for ext in extensions:
    files.extend(glob.glob(os.path.join(base_dir, "**", ext), recursive=True))

for file_path in files:
    filename = os.path.basename(file_path).lower()
    
    parent_dir = os.path.dirname(file_path)
    if os.path.dirname(parent_dir).lower() == assets_img_dir.lower():
        if os.path.basename(parent_dir).lower() in folders:
            # Ya está organizado
            continue

    if "piscina" in filename or "pool" in filename:
        dest_folder = "piscina"
    elif "cocina" in filename:
        dest_folder = "cocina"
    elif "dormitorio" in filename or "habitacion" in filename:
        dest_folder = "dormitorios"
    elif "baño" in filename or "bath" in filename or "bano" in filename:
        dest_folder = "banos"
    elif "salon" in filename:
        dest_folder = "salon"
    elif "exterior" in filename or "jardin" in filename:
        dest_folder = "exterior"
    elif "parque" in filename or "infantil" in filename:
        dest_folder = "parque_infantil"
    elif "recreo" in filename:
        dest_folder = "recreo"
    else:
        dest_folder = "otros"

    dest_path = os.path.join(assets_img_dir, dest_folder, os.path.basename(file_path))
    
    if os.path.exists(dest_path):
        if dest_path.lower() == file_path.lower():
            continue
        base, ext = os.path.splitext(os.path.basename(file_path))
        counter = 1
        while os.path.exists(dest_path):
            dest_path = os.path.join(assets_img_dir, dest_folder, f"{base}_{counter}{ext}")
            counter += 1

    try:
        shutil.move(file_path, dest_path)
        moved_files[dest_folder].append(os.path.basename(file_path))
    except Exception as e:
        print(f"Error moviendo {file_path}: {e}")

print("=== Resumen de Archivos Movidos ===")
total = 0
for folder, mlist in moved_files.items():
    print(f"- {folder}: {len(mlist)} archivos")
    total += len(mlist)
print(f"Total archivos procesados: {total}")
