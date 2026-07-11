import os
import io
import uuid
import imagehash
from PIL import Image, ImageFile
from models import ProcessedImage, ImageMetadata, ImageHash as HashModel
import numpy as np

Image.MAX_IMAGE_PIXELS = None
ImageFile.LOAD_TRUNCATED_IMAGES = True

def calculate_hashes(img: Image.Image) -> HashModel:
    return HashModel(
        average_hash=str(imagehash.average_hash(img)),
        difference_hash=str(imagehash.dhash(img)),
        perceptual_hash=str(imagehash.phash(img)),
        wavelet_hash=str(imagehash.whash(img))
    )

def extract_metadata(img: Image.Image, filename: str, file_size_kb: float) -> ImageMetadata:
    return ImageMetadata(
        filename=filename,
        format=img.format or "UNKNOWN",
        mode=img.mode,
        size=list(img.size),
        file_size_kb=file_size_kb
    )

def process_image(file_bytes: bytes, filename: str, static_dir: str) -> ProcessedImage:
    img_id = str(uuid.uuid4())
    img = Image.open(io.BytesIO(file_bytes)).convert("RGB")
    
    file_size_kb = len(file_bytes) / 1024.0
    
    hashes = calculate_hashes(img)
    metadata = extract_metadata(img, filename, file_size_kb)
    
    # Save image to static dir
    ext = filename.split('.')[-1] if '.' in filename else 'jpg'
    save_path = os.path.join(static_dir, f"{img_id}.{ext}")
    img.save(save_path)
    
    return ProcessedImage(
        id=img_id,
        filename=filename,
        url=f"/static/{img_id}.{ext}",
        metadata=metadata,
        hashes=hashes
    )
