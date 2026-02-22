import pandas as pd
import numpy as np
import joblib
import os

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_squared_error

DATA_PATH = os.path.join("data", "raw_dataset.csv")
MODEL_PATH = os.path.join("model", "heat_model.pkl")

print("Loading dataset...")
df = pd.read_csv(DATA_PATH)

# Convert column names to lowercase
df.columns = df.columns.str.lower()

print("Available Columns:", df.columns.tolist())

# Rename columns to standard names
df = df.rename(columns={
    "temperature_celsius": "temperature",
    "wind_kph": "wind_speed",
    "feels_like_celsius": "feels_like"
})

# Select required features
required_columns = [
    "temperature",
    "humidity",
    "wind_speed",
    "uv_index",
    "cloud",
    "feels_like"
]

df = df[required_columns]
df = df.dropna()

# Create Heat Risk Score (target variable)
df["heat_risk_score"] = (
    0.4 * df["temperature"] +
    0.25 * df["humidity"] -
    0.15 * df["wind_speed"] +
    0.1 * df["uv_index"] +
    0.05 * df["cloud"] +
    0.25 * df["feels_like"]
)

df["heat_risk_score"] = df["heat_risk_score"].clip(0, 100)

# Define features and target
X = df[required_columns]
y = df["heat_risk_score"]

print("Splitting dataset...")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print("Training Random Forest...")
model = RandomForestRegressor(
    n_estimators=200,
    max_depth=12,
    random_state=42
)

model.fit(X_train, y_train)

print("Evaluating model...")
preds = model.predict(X_test)

print("R2 Score:", r2_score(y_test, preds))
print("RMSE:", np.sqrt(mean_squared_error(y_test, preds)))

print("Saving model...")
joblib.dump(model, MODEL_PATH)

print("Model training complete.")