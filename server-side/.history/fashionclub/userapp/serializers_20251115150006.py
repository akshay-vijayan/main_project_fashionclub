from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UserProfile,UserAddress,bag,BagOrder,CustomerOrder,RateAndReview,ReviewModel
from fcadmin.serializers import ProductSerializer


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
    wish=ProductSerializer(many=True,read_only=True)
    class Meta:
        model=UserProfile
        fields="__all__"
        read_only_fields=["user"]
    def create(self, validated_data):
        user=self.context.get("user")
        print(user)
        print(user.is_authenticated)
        return UserProfile.objects.create(user=user,**validated_data)

class BagSerializer(serializers.ModelSerializer):
    fproduct=ProductSerializer(read_only=True)
    class Meta:
        model=bag
        fields="__all__"
        read_only_fields=["userprofile","product"]

    def create(self, validated_data):
        user=self.context.get("user")
        product=self.context.get("product")
        return bag.objects.create(userprofile=user,product=product,**validated_data)
    


class BagOrderSerializer(serializers.ModelSerializer):
    bproduct=ProductSerializer(read_only=True)
    class Meta:
        model=BagOrder
        fields="__all__"
        read_only_fields=["userprofile","product","count","size","damount","total_amount","corder"]

    def create(self,validated_data):
        user=self.context.get("user")
        product=self.context.get("product")
        corder=self.context.get("corder")
        count=self.context.get("count")
        size=self.context.get("size")
        damount=self.context.get("damount")
        total_amount=self.context.get("total_amount")
        return BagOrder.objects.create(userprofile=user,product=product,corder=corder,count=count,size=size,damount=damount,total_amount=total_amount)

class CustomerOrderSerializer(serializers.ModelSerializer):
    items=BagOrderSerializer(read_only=True,many=True)
    user=UserProfileSerializer(read_only=True)
    useraddress=UserAddressSerializer(read_only=True)
    class Meta:
        model=CustomerOrder
        fields="__all__"
        read_only_field=["status","date"]


class RRSerializer(serializers.ModelSerializer):
    ratingCount=serializers.IntegerField(read_only=true)
    class Meta:
        model=RateAndReview
        fields="__all__"
        read_only_fields=["puser","product"]
        unique_together=[("puser","product")]

    def create(self, validated_data):
        user=self.context.get("user")
        product=self.context.get("product")
        return RateAndReview.objects.create(puser=user,product=product,**validated_data)
    

class ReviewSerializer(serializers.ModelSerializer):
    user=serializers.CharField(read_only=True)
    class Meta:  
        model=ReviewModel
        fields="__all__"
        read_only_fields=["puser","product"]
        unique_together=[("puser","product"),]

    def create(self, validated_data):
        user=self.context.get("user")
        product=self.context.get("product")
        return ReviewModel.objects.create(puser=user,product=product,**validated_data)
