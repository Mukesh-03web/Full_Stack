from django.contrib import admin
from django.urls import path
from accounts.views import SignupView, LoginView , WeatherProxyView
from rest_framework_simplejwt.views import TokenObtainPairView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("signup/", SignupView.as_view()),
    path("login/", LoginView.as_view()),
    path("weather/", WeatherProxyView.as_view()),
    path("token/", TokenObtainPairView.as_view()),
]