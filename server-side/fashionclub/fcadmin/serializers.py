from rest_framework import serializers
from .models import ProductModel,ProductImageModel


class ProductImageSerializer(serializers.ModelSerializer):   
    class Meta:
        model=ProductImageModel
        fields="__all__"
        read_only_fields=["product"]

    def create(self, validated_data):
        product=self.context.get("product")
        return ProductImageModel.objects.create(product=product,**validated_data)
    


class SproductSerializer(serializers.ModelSerializer):
    class Meta:
        model=ProductModel
        fields=["id","image"]

class ProductSerializer(serializers.ModelSerializer):
    similarproduct=SproductSerializer(many=True,read_only=True)
    productimages=ProductImageSerializer(many=True,read_only=True)
    rating=serializers.IntegerField(read_only=True)
    ratingCount=serializers.IntegerField(read_only=True)
    reviewlist=serializers.SerializerMethodField()
    def get_reviewlist(self,obj):
        from userapp.serializers import ReviewSerializer
        return ReviewSerializer(obj.proreview.all(),many=True).data
    

    class Meta:
        model=ProductModel
        fields="__all__"
        read_only_fields=["date","reviewlist"]

