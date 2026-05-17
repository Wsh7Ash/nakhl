from fastapi import APIRouter
from typing import Optional

router = APIRouter()

@router.get("/experts")
async def get_experts(country: Optional[str] = None):
    # In production, this would query the database
    return {
        "experts": [
            {
                "id": 1,
                "name": "Dr. Ahmed Al-Rashid",
                "specialization": "Date Palm Diseases",
                "location": "Riyadh",
                "contact": "ahmed@agriculture.sa",
                "rating": 4.8
            },
            {
                "id": 2,
                "name": "Dr. Fatima Al-Hassan",
                "specialization": "Plant Pathology",
                "location": "Jeddah",
                "contact": "fatima@agriculture.sa",
                "rating": 4.9
            }
        ]
    }
