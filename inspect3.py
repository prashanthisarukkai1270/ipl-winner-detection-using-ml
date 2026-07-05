import pandas as pd
import pickle
import json
import numpy as np

with open("meta.json", "r") as f:
    metadata = json.load(f)
with open("ipl_model.pkl", "rb") as f:
    model = pickle.load(f)

t1 = "Chennai Super Kings"
t2 = "Mumbai Indians"
c = "Chennai"

t1_enc = metadata["teams"].index(t1)
t2_enc = metadata["teams"].index(t2)
c_enc = metadata["cities"].index(c)

df = pd.DataFrame([{
    'team1_enc': t1_enc,
    'team2_enc': t2_enc,
    'city_enc': c_enc,
    'toss_winner_is_team1': 1,
    'bat_first': 1,
    'season': 2024
}])
pred = model.predict(df)
print("Prediction output:", pred[0], type(pred[0]))
try:
    print("Winner team:", metadata["teams"][pred[0]])
except:
    pass
