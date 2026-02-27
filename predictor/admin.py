from django.contrib import admin

# Register your models here.
from .models import PredictionRecord

admin.site.register(PredictionRecord)