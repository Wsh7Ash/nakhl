from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import predictions, experts

app = FastAPI(
    title="Nakhl API",
    description="Date Palm Disease Detection API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predictions.router, prefix="/api", tags=["predictions"])
app.include_router(experts.router, prefix="/api", tags=["experts"])

@app.get("/")
async def root():
    return {"message": "Nakhl API - Date Palm Disease Detection"}
