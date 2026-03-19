from django.contrib import admin
from .models import ContactMessage, MoodEntry, UserProfile, TherapySession

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'subject', 'status', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['name', 'email', 'subject']

admin.site.register([MoodEntry, UserProfile, TherapySession])