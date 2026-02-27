from django.urls import path
from .views import predict, signup_view, login_view, logout_view, check_auth

urlpatterns = [
    path('predict/', predict, name='predict'),
    path('signup/', signup_view, name='signup'),
    path('login/', login_view, name='login'),
     path('logout/', logout_view, name='logout'),
     path('check-auth/', check_auth, name='check_auth'),
]