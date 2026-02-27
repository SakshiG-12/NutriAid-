import pandas as pd
import random

symptoms = [
    "fatigue", "pale_skin", "hair_loss", "muscle_cramps",
    "poor_night_vision", "bone_pain", "depression", "tingling_hands_feet"
]

deficiencies = ["Iron", "Calcium", "Vitamin B12", "Vitamin D", "Vitamin A"]

# Generating data
data = []
for _ in range(250):
    row = {symptom: random.randint(0, 1) for symptom in symptoms}
    
    if row["fatigue"] and row["pale_skin"]:
        deficiency = "Iron"
    elif row["muscle_cramps"] and row["bone_pain"]:
        deficiency = "Calcium"
    elif row["tingling_hands_feet"] and row["depression"]:
        deficiency = "Vitamin B12"
    elif row["poor_night_vision"]:
        deficiency = "Vitamin A"
    elif row["fatigue"] and row["bone_pain"]:
        deficiency = "Vitamin D"
    else:
        deficiency = random.choice(deficiencies)
    
    row["deficiency"] = deficiency
    data.append(row)

df = pd.DataFrame(data)

df.to_csv("nutrition_deficiency_dataset.csv", index=False)
print(" Dataset created!")
