from django.db import models

# Create your models here.
from django.contrib.auth.models import User

class PredictionRecord(models.Model):
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    symptoms = models.TextField()
    diet = models.CharField(max_length=50)
    lifestyle = models.CharField(max_length=50)
    predicted_deficiency = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} - {self.predicted_deficiency} on {self.created_at.date()}"

