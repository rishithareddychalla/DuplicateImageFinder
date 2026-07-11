from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from typing import List
import os
import time

from models import ProcessResponse, ProcessedImage
from services.image_processor import process_image
from services.similarity import find_similarities

app = FastAPI(title="VisionVault AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("static", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.post("/api/process", response_model=ProcessResponse)
async def process_images(
    files: List[UploadFile] = File(...),
    duplicate_threshold: float = Form(95.0),
    near_duplicate_threshold: float = Form(85.0)
):
    try:
        start_time = time.time()
        
        processed_images: List[ProcessedImage] = []
        
        for file in files:
            contents = await file.read()
            processed_image = process_image(contents, file.filename, "static")
            processed_images.append(processed_image)
            
        similarities, duplicate_groups = find_similarities(
            processed_images,
            duplicate_threshold=duplicate_threshold,
            near_duplicate_threshold=near_duplicate_threshold
        )
    except Exception as e:
        from fastapi import HTTPException
        raise HTTPException(status_code=400, detail=str(e))
    
    end_time = time.time()
    
    stats = {
        "total_images": len(processed_images),
        "processing_time_ms": round((end_time - start_time) * 1000, 2),
        "exact_duplicates": sum(1 for s in similarities if s.match_type == "exact"),
        "near_duplicates": sum(1 for s in similarities if s.match_type == "near"),
        "visually_similar": sum(1 for s in similarities if s.match_type == "similar")
    }
    
    return ProcessResponse(
        images=processed_images,
        similarities=similarities,
        duplicate_groups=duplicate_groups,
        stats=stats
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
