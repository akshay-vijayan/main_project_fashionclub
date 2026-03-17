from django.db import models
from django.contrib.auth.models import User


# Create your models here.
class UserProfile(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE,related_name="user_profile")
    profilename=models.CharField(max_length=100)
    dob=models.DateField(null=True)
    options=(("male","male"),
             ("female","female"),
             ("others","others"))
    gender=models.CharField(max_length=100,choices=options)
    email=models.EmailField(max_length=200)
    phone=models.PositiveIntegerField(null=True)
    aphone=models.PositiveBigIntegerField(null=True)
    

    def useraddress(self):
        return UserAddress.objects.filter(puser=self)
    
    # def __str__(self):
    #     return self.user
  
    # def UserCount(self):
    #     users=User.objects.all()
    #     count=users.count()
    #     return count



class UserAddress(models.Model):
    puser=models.ForeignKey(UserProfile,on_delete=models.CASCADE,related_name="profileaddress")
    name=models.CharField(max_length=100)
    hname=models.CharField(max_length=100)
    lmark=models.CharField(max_length=100,blank=True)
    post=models.CharField(max_length=100)
    pin=models.PositiveIntegerField()
    region=models.CharField(max_length=100,blank=True)
    district=models.CharField(max_length=100)
    state=models.CharField(max_length=100)
    default=models.CharField(max_length=100)

    def save(self,*args,**kwargs):
        res=UserAddress.objects.all().count()
        if res==False:
            self.default="DEFAULT"     
        super(UserAddress,self).save(*args,**kwargs)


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
