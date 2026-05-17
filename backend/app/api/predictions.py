from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class PredictionRequest(BaseModel):
    image: str  # base64 encoded
    location: Optional[str] = None

class PredictionResponse(BaseModel):
    disease: str
    confidence: float
    treatment: str
    severity: str

@router.post("/predict", response_model=PredictionResponse)
async def predict_disease(request: PredictionRequest):
    # In production, this would use TensorFlow Lite for inference
    # Simulated response for demo
    return PredictionResponse(
        disease="red_weevil",
        confidence=0.92,
        treatment="Apply pheromone traps and inject insecticide into trunk",
        severity="critical"
    )
