from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.models import User
from django.contrib.auth import login, logout, authenticate
from django.contrib.auth.decorators import login_required
from .models import PredictionRecord
from collections import Counter

import joblib
import os
import pandas as pd
import json

# Load the ML model once
model_path = os.path.join(os.path.dirname(__file__), 'nutrition_model.pkl')
model = joblib.load(model_path)

trained_features = model.feature_names_in_.tolist()

@csrf_exempt
def predict(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            print("Incoming Data:", data)

            # Extract user inputs
            symptoms = data.get('symptoms', [])
            diet = data.get('diet', '')
            lifestyle = data.get('lifestyle', '')
            print("Symptoms:", symptoms)
            print("Diet:", diet)
            print("Lifestyle:", lifestyle)

            # Initializing all features to 0
            input_data = {feature: 0 for feature in trained_features}

            # Marking symptom features as 1
            for symptom in symptoms:
                normalized = symptom.lower().replace(" ", "_")
                if normalized in input_data:
                    input_data[normalized] = 1

            # Encoding diet and lifestyle if exist in trained features
            if diet.lower() in input_data:
                input_data[diet.lower()] = 1
            if lifestyle.lower() in input_data:
                input_data[lifestyle.lower()] = 1

            # Creating input DataFrame
            input_df = pd.DataFrame([input_data])
            print("Input DataFrame:\n", input_df)

            # Predict
            prediction = model.predict(input_df)
            predicted_deficiency = prediction[0]
            print("Predicted Deficiency:", predicted_deficiency)

            #  Save prediction if user is logged in
            if request.user.is_authenticated:
                PredictionRecord.objects.create(
                    user=request.user,
                    symptoms=",".join(symptoms),
                    diet=diet,
                    lifestyle=lifestyle,
                    predicted_deficiency=predicted_deficiency
                )
                print("Prediction saved to DB for user:", request.user.username)
            else:
                print(" User not authenticated — prediction not saved.")


            deficiency_remedies = {
                "Iron": [
                    "Eat spinach, lentils, chickpeas, and kidney beans.",
                    "Include pumpkin seeds, quinoa, tofu, and dried fruits like raisins or apricots.",
                    "Pair iron-rich foods with vitamin C sources like oranges or tomatoes.",
                    "Use iron-fortified cereals or flours if available.",
                    "Cook food in iron utensils for natural iron infusion."
                ],
                "Vitamin A": [
                    "Eat orange and yellow fruits and vegetables like carrots, sweet potatoes, pumpkin, and mangoes.",
                    "Include leafy greens such as spinach, kale, and collards.",
                    "Consume animal sources like liver, eggs, and dairy.",
                    "Use fortified foods like milk and cereals.",
                    "Include healthy fats (like nuts and seeds) to improve Vitamin A absorption."
                ],
                "Vitamin D": [
                    "Get 15-20 minutes of sunlight daily on face and arms.",
                    "Eat fortified foods like milk, orange juice, and cereals.",
                    "Include mushrooms exposed to sunlight (like maitake or UV-treated mushrooms).",
                    "Incorporate plant-based milks fortified with Vitamin D.",
                    "Practice light outdoor activities daily."
                ],
                "Vitamin B12": [
                    "Eat fortified cereals, nutritional yeast, and plant-based milk alternatives.",
                    "Include fermented foods like tempeh and pickled vegetables.",
                    "Consume dairy products like milk, yogurt, and cheese.",
                    "Monitor B12 levels regularly if vegan.",
                    "Consider B12-fortified snacks or supplements if advised."
                ],
                "Calcium": [
                    "Consume sesame seeds, almonds, and chia seeds.",
                    "Include leafy greens like spinach, methi, and amaranth.",
                    "Eat calcium-fortified plant milks like soy or almond milk.",
                    "Add ragi (finger millet), tofu, and white beans.",
                    "Ensure enough Vitamin D for calcium absorption."
                ],
                "Magnesium": [
                    "Eat whole grains like brown rice, oats, and millets.",
                    "Include legumes like lentils, chickpeas, and black beans.",
                    "Consume leafy greens like spinach and swiss chard.",
                    "Add nuts and seeds like sunflower seeds and flaxseeds.",
                    "Limit processed foods which reduce magnesium absorption."
                ]
            }

            # Returning result
            remedy = deficiency_remedies.get(predicted_deficiency, ["No remedy found."])
            return JsonResponse({
                'prediction': predicted_deficiency,
                'remedy': remedy
            })

        except Exception as e:
            print("Error in prediction:", str(e))
            return JsonResponse({'error': str(e)}, status=500)

    return JsonResponse({'error': 'Invalid request method'}, status=400)


@csrf_exempt
def signup_view(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            username = data.get('username')
            password1 = data.get('password1')
            password2 = data.get('password2')

            if User.objects.filter(username=username).exists():
                return JsonResponse({'success': False, 'message': 'Username already exists'}, status=400)

            if password1 != password2:
                return JsonResponse({'success': False, 'message': 'Passwords do not match'}, status=400)

            user = User.objects.create_user(username=username, password=password1)
            user = authenticate(request, username=username, password=password1)
            if user is not None:
                login(request, user)
                return JsonResponse({'success': True, 'message': 'Signup successful and logged in!'})

            return JsonResponse({'success': False, 'message': 'User created, but login failed'}, status=500)

        except Exception as e:
            print("Signup error:", e)
            return JsonResponse({'success': False, 'message': 'Something went wrong'}, status=500)

    return JsonResponse({'success': False, 'message': 'Invalid request'}, status=400)


@csrf_exempt
def login_view(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            username = data.get('username')
            password = data.get('password')

            user = authenticate(request, username=username, password=password)

            if user is not None:
                login(request, user)
                return JsonResponse({'success': True, 'message': 'Login successful'})
            else:
                return JsonResponse({'success': False, 'message': 'Invalid credentials'}, status=400)

        except Exception as e:
            print("Login error:", e)
            return JsonResponse({'success': False, 'message': 'Something went wrong'}, status=500)

    return JsonResponse({'success': False, 'message': 'Invalid request'}, status=400)


@csrf_exempt
def logout_view(request):
    if request.method == 'POST':
        logout(request)
        return JsonResponse({'success': True, 'message': 'Logged out successfully'})
    else:
        return JsonResponse({'success': False, 'message': 'Only POST method allowed'})

def check_auth(request):
    if request.user.is_authenticated:
        return JsonResponse({'authenticated': True, 'username': request.user.username})
    else:
        return JsonResponse({'authenticated': False})