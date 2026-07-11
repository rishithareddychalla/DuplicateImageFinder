import imagehash
from typing import List, Dict, Tuple
from models import ProcessedImage, SimilarityResult

def hex_to_hash(hex_str: str) -> imagehash.ImageHash:
    return imagehash.hex_to_hash(hex_str)

def compute_similarity(hash1_str: str, hash2_str: str) -> float:
    hash1 = hex_to_hash(hash1_str)
    hash2 = hex_to_hash(hash2_str)
    diff = hash1 - hash2
    # Image hash has 64 bits
    sim = 1.0 - (diff / 64.0)
    return max(0.0, sim)

def find_similarities(images: List[ProcessedImage], duplicate_threshold: float = 95.0, near_duplicate_threshold: float = 85.0) -> Tuple[List[SimilarityResult], List[List[str]]]:
    results = []
    
    # Simple union-find for duplicate groups
    parent = {img.id: img.id for img in images}
    
    def find(i):
        if parent[i] == i:
            return i
        parent[i] = find(parent[i])
        return parent[i]
        
    def union(i, j):
        root_i = find(i)
        root_j = find(j)
        if root_i != root_j:
            parent[root_i] = root_j

    for i in range(len(images)):
        for j in range(i + 1, len(images)):
            img1 = images[i]
            img2 = images[j]
            
            # Combine similarities from different hashes
            sim_avg = compute_similarity(img1.hashes.average_hash, img2.hashes.average_hash)
            sim_diff = compute_similarity(img1.hashes.difference_hash, img2.hashes.difference_hash)
            sim_per = compute_similarity(img1.hashes.perceptual_hash, img2.hashes.perceptual_hash)
            sim_wav = compute_similarity(img1.hashes.wavelet_hash, img2.hashes.wavelet_hash)
            
            overall_sim = (sim_avg * 0.2) + (sim_diff * 0.2) + (sim_per * 0.3) + (sim_wav * 0.3)
            overall_sim = overall_sim * 100 # percentage
            
            match_type = "different"
            if overall_sim >= duplicate_threshold:
                match_type = "exact"
            elif overall_sim >= near_duplicate_threshold:
                match_type = "near"
            elif overall_sim >= 75.0:
                match_type = "similar"
            
            is_duplicate = match_type == "exact"
            is_near = match_type == "near"
            
            if match_type != "different":
                results.append(SimilarityResult(
                    image1_id=img1.id,
                    image2_id=img2.id,
                    similarity_score=overall_sim,
                    is_duplicate=is_duplicate,
                    is_near_duplicate=is_near,
                    match_type=match_type,
                    method="ensemble_hash"
                ))
            
            # Group both exact and near as duplicates based on user requirements
            if match_type in ["exact", "near"]:
                union(img1.id, img2.id)
                
    # Build duplicate groups
    groups = {}
    for img in images:
        root = find(img.id)
        if root not in groups:
            groups[root] = []
        groups[root].append(img.id)
        
    duplicate_groups = [g for g in groups.values() if len(g) > 1]
    
    return results, duplicate_groups
