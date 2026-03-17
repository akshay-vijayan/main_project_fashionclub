from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UserProfile,UserAddress,ProductModel


class UserRegistrationSerilaizer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=["username","password","email"]

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)
    
class UserAddressSerializer(serializers.ModelSerializer):
    lmark=serializers.CharField(required=False,allow_blank=True)
    region=serializers.CharField(required=False,allow_blank=True)
    class Meta:
        model=UserAddress
        fields="__all__"
        read_only_fields=["puser","default"]
    def create(self, validated_data):
        userprofile=self.context.get("userprofile")
        return UserAddress.objects.create(puser=userprofile,**validated_data)
    
class UserProfileSerializer(serializers.ModelSerializer):
    useraddress=UserAddressSerializer(many=True,read_only=True)
    class Meta:
        model=UserProfile
        fields="__all__"
        read_only_fields=["user"]
    def create(self, validated_data):
        user=self.context.get("user")
        print(user)
        print(user.is_authenticated)
        return UserProfile.objects.create(user=user,**validated_data)


class ProductSerializer(serializers.ModelSerializer):
    sleeves=serializers.CharField(required=False,allow_blank=True)
    material=serializers.CharField(required=False,allow_blank=True)
    productinfo=serializers.CharField(required=False,allow_blank=True)
    image=serializers.ImageField(required=False,allow_null=True)
    image=serializers.IntegerField(required=False,allow_null=True)
    class Meta:
        model=ProductModel
        fields="__all__"
        read_only_fields=["date"]