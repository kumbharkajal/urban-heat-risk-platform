from pydantic import BaseModel

class HeatPredictionRequest(BaseModel):
    temperature: float
    humidity: float
    wind_speed: float
    uv_index: float
    cloud: float
    feels_like: float