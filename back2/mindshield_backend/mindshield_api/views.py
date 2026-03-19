# from rest_framework import status
# from rest_framework.decorators import api_view, permission_classes
# from rest_framework.permissions import IsAuthenticated
# from rest_framework.response import Response
# from .models import ContactMessage, MoodEntry, UserProfile
# from .serializers import ContactSerializer, MoodEntrySerializer

# @api_view(['POST'])
# def submit_contact(request):
#     serializer = ContactSerializer(data=request.data)
#     if serializer.is_valid():
#         serializer.save()
#         return Response({
#             'message': 'Message sent successfully! We\'ll respond within 24h.',
#             'status': 'success'
#         }, status=status.HTTP_201_CREATED)
#     return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# @api_view(['POST'])
# @permission_classes([IsAuthenticated])
# def log_mood(request):
#     data = request.data
#     data['user'] = request.user.id
#     serializer = MoodEntrySerializer(data=data)
#     if serializer.is_valid():
#         mood_entry = serializer.save()
#         # Update user profile
#         profile, created = UserProfile.objects.get_or_create(user=request.user)
#         profile.mood_history.append({
#             'mood': data['mood'],
#             'notes': data['notes'],
#             'timestamp': mood_entry.created_at.isoformat()
#         })
#         profile.save()
#         return Response({'message': 'Mood logged successfully!'}, status=status.HTTP_201_CREATED)
#     return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# @api_view(['GET'])
# @permission_classes([IsAuthenticated])
# def user_profile(request):
#     profile, created = UserProfile.objects.get_or_create(user=request.user)
#     serializer = UserProfileSerializer(profile)
#     return Response(serializer.data)
from django.http import JsonResponse
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import ContactSerializer

@api_view(['POST'])
def contact_view(request):
    """
    Accepts a contact message from the user and saves it to the database.
    """
    serializer = ContactSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({
            'message': "Message sent successfully! We'll respond within 24h.",
            'status': 'success'
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
def test_api(request):
    return JsonResponse({"message": "Hello from Django 🚀"})
    