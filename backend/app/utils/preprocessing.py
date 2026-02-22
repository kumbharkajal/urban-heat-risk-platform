import numpy as np

def preprocess_input(data: dict):
    """
    Convert input dictionary into ML-ready numpy array
    """

    features = np.array([[
        data["temperature"],
        data["humidity"],
        data["wind_speed"],
        data["solar_radiation"]
    ]])

    return features