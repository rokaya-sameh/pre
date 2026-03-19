from django.urls import path
from .views import test_api, contact_view

urlpatterns = [
    path('test/', test_api),
    path('contact/', contact_view),
]