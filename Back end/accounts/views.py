from django.shortcuts import render
from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import SignupSerializer
import requests
from rest_framework.permissions import IsAuthenticated

class SignupView(APIView):

    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        print(request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "User registered successfully"},
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class LoginView(APIView):

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(username=username, password=password)

        if user is not None:
            return Response(
                {"message": "Login successful"},
                status=status.HTTP_200_OK
            )

        return Response(
            {"error": "Invalid username or password"},
            status=status.HTTP_400_BAD_REQUEST
        )
class WeatherProxyView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        url = (
            "https://api.open-meteo.com/v1/forecast"
            "?latitude=13.08&longitude=80.27&current_weather=true"
        )
        r = requests.get(url, timeout=5)
        return Response(r.json())