from django.db import models
from django.contrib.auth.models import User
from fcadmin.models import ProductModel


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
    wishlist=models.ManyToManyField(ProductModel,related_name="wishlist",blank=True)
    

    def useraddress(self):
        return UserAddress.objects.filter(puser=self)
    
    def wish(self):
        return self.wishlist.all()
  
    def __str__(self):
        return self.profilename
  
    # def UserCount(self):
    #     users=User.objects.all()
    #     count=users.count()
    #     return count

    def cOrderCount(self):
        corderc=CustomerOrder.objects.filter(puser=self).count()
        return corderc
    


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




class bag(models.Model):
    userprofile=models.ForeignKey(UserProfile,on_delete=models.CASCADE,related_name="userbag")
    product=models.ForeignKey(ProductModel,on_delete=models.CASCADE,related_name="productbag")
    size=models.CharField(max_length=100)
    count=models.PositiveIntegerField(default=1)
    damount=models.PositiveIntegerField()
    total_amount=models.PositiveIntegerField()
    corder=models.ForeignKey(CustomerOrder,on_delete=models.SET_NULL,null=True,blank=True)

    def fproduct(self):
        return self.product
        
class BagOrder(models.Model):
    userprofile=models.ForeignKey(UserProfile,on_delete=models.CASCADE,related_name="userbagorder")
    product=models.ForeignKey(ProductModel,on_delete=models.CASCADE,related_name="productbagorder")
    size=models.CharField(max_length=100)
    count=models.PositiveIntegerField(default=1)
    damount=models.PositiveIntegerField()
    total_amount=models.PositiveIntegerField()
    corder=models.ForeignKey(CustomerOrder,on_delete=models.SET_NULL,null=True,blank=True)

    def bproduct(self):
        return self.product


class CustomerOrder(models.Model):
    puser=models.ForeignKey(UserProfile,on_delete=models.CASCADE,related_name="cusorder")
    address=models.ForeignKey(UserAddress,on_delete=models.CASCADE,related_name="cusaddress")
    total_amount=models.PositiveIntegerField()
    payment_method=models.CharField(max_length=100)
    status=models.CharField(max_length=100,default="Processing")
    date=models.DateField(auto_now_add=True)

    def items(self):
        res=BagOrder.objects.filter(corder=self)
        return res
    
    def user(self):
        return self.puser
    
    def useraddress(self):
        return self.address















class RateAndReview(models.Model):
    puser=models.ForeignKey(UserProfile,on_delete=models.CASCADE,related_name="userrr")
    product=models.ForeignKey(ProductModel,on_delete=models.CASCADE,related_name="prorr")
    rating=models.PositiveIntegerField(null=True,blank=True)
    # review=models.TextField(blank=True)

  




class ReviewModel(models.Model):
    puser=models.ForeignKey(UserProfile,on_delete=models.CASCADE,related_name="userreviw")
    product=models.ForeignKey(ProductModel,on_delete=models.CASCADE,related_name="proreview")
    review=models.TextField(blank=True)
    date=models.DateField(auto_now_add=True)


    def user(self):
        return self.puser.profilename
    
   