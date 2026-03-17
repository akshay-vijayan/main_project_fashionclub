from rest_framework import serializers
from .models import ProductModel,ProductImageModel
from userapp.serializers import ReviewSerializer


class ProductImageSerializer(serializers.ModelSerializer):   
    class Meta:
        model=ProductImageModel
        fields="__all__"
        read_only_fields=["product"]

    def create(self, validated_data):
        product=self.context.get("product")
        return ProductImageModel.objects.create(product=product,**validated_data)

class ProductSerializer(serializers.ModelSerializer):
    productimages=ProductImageSerializer(many=True,read_only=True)
    proreview=ReviewSerializer(many=True,read_only=True)
    class Meta:
        model=ProductModel
        fields="__all__"
        read_only_fields=["date"]

