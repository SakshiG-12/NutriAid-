import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle

df = pd.read_csv("nutrition_deficiency_dataset.csv")

X = df.drop("deficiency", axis=1)
y = df["deficiency"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
clf = RandomForestClassifier()
clf.fit(X_train, y_train)

with open("nutrition_model.pkl", "wb") as f:
    pickle.dump(clf, f)

print("Model trained and saved !")
