from django.db import models
from userapp.models import UserProfile,ProductModel

# Create your models here.

class ProductModel(models.Model):
    productname=models.CharField(max_length=100)
    brand=models.CharField(max_length=100)
    color=models.CharField(max_length=100)
    price=models.PositiveBigIntegerField()
    fit=models.CharField(max_length=100,blank=True)
    collar=models.CharField(max_length=100,blank=True)
    sleeves=models.CharField(max_length=100,blank=True)
    material=models.CharField(max_length=100,blank=True)
    image=models.ImageField(upload_to="media",null=True, blank=True)
    productinfo=models.TextField(max_length=400,blank=True)
    discount=models.PositiveBigIntegerField(null=True,blank=True)
    date=models.DateField(auto_now_add=True)

    def productimages(self):
        return ProductImageModel.objects.filter(product=self)
    def __str__(self):
        return self.productname
class ProductImageModel(models.Model):
    product=models.ForeignKey(ProductModel,on_delete=models.CASCADE,related_name="productandimage")
    image1=models.ImageField(upload_to="media2")
    image2=models.ImageField(upload_to="media2",null=True,blank=True)
    image3=models.ImageField(upload_to="media2",null=True,blank=True)
    image4=models.ImageField(upload_to="media2",null=True,blank=True)





class Bag(models.Model):
    userprofile=models.ForeignKey(UserProfile,on_delete=models.CASCADE,related_name="baguser")
    product=models.ForeignKey(ProductModel,on_delete=models.CASCADE,related_name="productbag")
    size=models.CharField(max_length=100)
    count=models.PositiveIntegerField(default=1)
    