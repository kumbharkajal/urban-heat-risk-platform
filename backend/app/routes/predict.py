from fastapi import APIRouter
from app.services.model_service import HeatRiskModel

router = APIRouter()
model = HeatRiskModel()

@router.post("/")
def predict_heat(data: dict):
    return model.predict(data)