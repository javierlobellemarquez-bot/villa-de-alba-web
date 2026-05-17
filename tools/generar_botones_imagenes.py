import os
from PIL import Image, ImageDraw, ImageFont

def process_image(img_path, title, subtitle, output_name, output_dir):
    try:
        base_img = Image.open(img_path).convert("RGBA")
    except Exception as e:
        print(f"Error cargando {img_path}: {e}")
        return

    width, height = base_img.size
    
    gradient = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(gradient)
    
    gradient_height = int(height * 0.35) 
    gradient_start = height - gradient_height
    
    for y in range(height):
        if y < gradient_start:
            alpha = 0
        else:
            fraction = (y - gradient_start) / gradient_height
            alpha = int(255 * (fraction ** 1.3))
        
        draw.line([(0, y), (width, y)], fill=(255, 255, 255, alpha))
        
    result = Image.alpha_composite(base_img, gradient)
    
    try:
        font_title = ImageFont.truetype("segoeui.ttf", int(height * 0.07))
        font_sub = ImageFont.truetype("segoeuil.ttf", int(height * 0.035))
    except:
        font_title = ImageFont.load_default()
        font_sub = ImageFont.load_default()

    draw_text = ImageDraw.Draw(result)
    
    t_bbox = draw_text.textbbox((0, 0), title, font=font_title)
    t_width = t_bbox[2] - t_bbox[0]
    t_x = (width - t_width) / 2
    t_y = height - int(height * 0.18)
    
    draw_text.text((t_x, t_y), title, font=font_title, fill="#2b2b2b")
    
    s_bbox = draw_text.textbbox((0, 0), subtitle, font=font_sub)
    s_width = s_bbox[2] - s_bbox[0]
    s_x = (width - s_width) / 2
    s_y = t_y + (t_bbox[3] - t_bbox[1]) + int(height * 0.015)
    
    draw_text.text((s_x, s_y), subtitle, font=font_sub, fill="#666666")
    
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, f"Boton_{output_name}.png")
    result.convert("RGB").save(output_path, "PNG", quality=100)
    print(f"Creado con éxito: {output_path}")

images_to_process = [
    {
        "file": r"Fotos Villa de alba\images\piscina\25024.jpg", 
        "title": "La Casa", 
        "subtitle": "Zonas y comodidades"
    },
    {
        "file": r"Fotos Villa de alba\images\(RESUMEN CASA)\salon_salon-chimenea.webp", 
        "title": "Guía", 
        "subtitle": "WiFi y normas"
    },
    {
        "file": r"Fotos Villa de alba\images\TURISMO.webp", 
        "title": "Turismo", 
        "subtitle": "Qué ver y hacer"
    },
    {
        "file": r"Fotos Villa de alba\images\(RESUMEN CASA)\Retrato ALBA.png", 
        "title": "Pregunta a Alba", 
        "subtitle": "Tu asistente IA"
    }
]

print("Procesando imágenes...")
output_directory = "public/images/botones_hero"
for item in images_to_process:
    if os.path.exists(item["file"]):
        process_image(item["file"], item["title"], item["subtitle"], item["title"].replace(" ", "_"), output_directory)
    else:
        print(f"NO ENCONTRADA: {item['file']}")

