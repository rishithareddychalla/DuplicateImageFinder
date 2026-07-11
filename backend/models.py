from typing import List, Dict, Any, Optional
from pydantic import BaseModel

class ImageHash(BaseModel):
    average_hash: str
    difference_hash: str
    perceptual_hash: str
    wavelet_hash: str

class ImageMetadata(BaseModel):
    filename: str
    format: str
    mode: str
    size: List[int]
    file_size_kb: float

class ProcessedImage(BaseModel):
    id: str
    filename: str
    url: str
    metadata: ImageMetadata
    hashes: ImageHash

class SimilarityResult(BaseModel):
    image1_id: str
    image2_id: str
    similarity_score: float
    is_duplicate: bool
    is_near_duplicate: bool
    match_type: str
    method: str

class ProcessResponse(BaseModel):
    images: List[ProcessedImage]
    similarities: List[SimilarityResult]
    duplicate_groups: List[List[str]]
    stats: Dict[str, Any]
