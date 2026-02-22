import joblib
from app.config import settings

class HeatRiskModel:

    def __init__(self):
        self.model = joblib.load(settings.MODEL_PATH)

    def predict(self, data: dict):

        features = [[
            data["temperature"],
            data["humidity"],
            data["wind_speed"],
            data["uv_index"],
            data["cloud"],
            data["feels_like"]
        ]]

        prediction = self.model.predict(features)[0]

        if prediction <= 35:
            level = "Low"
        elif prediction <= 70:
            level = "Moderate"
        else:
            level = "High"

        return {
            "heat_risk_score": round(float(prediction), 2),
            "risk_level": level
        }