import pickle
import sys

try:
    with open('ipl_model.pkl', 'rb') as f:
        model = pickle.load(f)
    print("Model type:", type(model))
    if hasattr(model, 'feature_names_in_'):
        print("Features:", list(model.feature_names_in_))
    elif hasattr(model, 'get_booster'):
        print("Features xgboost:", model.get_booster().feature_names)
    elif hasattr(model, 'feature_names'):
         print("Features:", model.feature_names)
except Exception as e:
    print("Error loading model:", type(e).__name__, e)
