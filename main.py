from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import json
import pandas as pd

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

with open("meta.json", "r") as f:
    metadata = json.load(f)

with open("ipl_model.pkl", "rb") as f:
    model = pickle.load(f)

class PredictionRequest(BaseModel):
    team1: str
    team2: str
    city: str
    toss_winner_is_team1: int
    bat_first: int
    season: int

@app.get("/meta")
def get_meta():
    return metadata

@app.post("/predict")
def predict_match(req: PredictionRequest):
    try:
        if req.team1 not in metadata["teams"] or req.team2 not in metadata["teams"]:
            raise ValueError("Invalid team name")
        if req.city not in metadata["cities"]:
            raise ValueError("Invalid city name")
            
        team1_enc = metadata["teams"].index(req.team1)
        team2_enc = metadata["teams"].index(req.team2)
        city_enc = metadata["cities"].index(req.city)
        
        input_df = pd.DataFrame([{
            'team1_enc': team1_enc,
            'team2_enc': team2_enc,
            'city_enc': city_enc,
            'toss_winner_is_team1': req.toss_winner_is_team1,
            'bat_first': req.bat_first,
            'season': req.season
        }])
        
        pred = model.predict(input_df)[0]
        winner = req.team1 if int(pred) == 1 else req.team2
        return {"winner": winner}
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
