from django.db import models
from django.contrib.auth.models import User
# models.py
from django.db import models

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.subject}"
class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    mood_history = models.JSONField(default=list, blank=True)
    therapy_sessions = models.IntegerField(default=0)
    subscription_plan = models.CharField(max_length=20, default='free')

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, default='new')

class TherapySession(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    therapist_name = models.CharField(max_length=100)
    date = models.DateTimeField()
    duration = models.IntegerField(default=60)  # minutes
    status = models.CharField(max_length=20, default='scheduled')

class MoodEntry(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    mood = models.IntegerField(choices=[(i,i) for i in range(1,6)])  # 1-5
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)