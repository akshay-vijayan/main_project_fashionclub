from django.db import models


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
    similarproduct=models.ManyToManyField("self",blank=True)

    def productimages(self):
        return ProductImageModel.objects.filter(product=self)
    def __str__(self):
        return f"{self.productname},{self.brand},{self.color}"
    
    def reviews(self):
        return self.proreview.all()
    
    def rating(self):
        res=self.prorr.all()
        c=res.count()
        if c:
            num=[i.rating for i in res]
            trate=sum(num)/c
            return trate
        
    def ratingCount(self):
        res=self.prorr.all()
        c=res.count()
        return c
    def sproduct(self):
        return self.similarproduct.all()

    


class ProductImageModel(models.Model):
    product=models.ForeignKey(ProductModel,on_delete=models.CASCADE,related_name="productandimage")
    image1=models.ImageField(upload_to="media2")
    image2=models.ImageField(upload_to="media2",null=True,blank=True)
    image3=models.ImageField(upload_to="media2",null=True,blank=True)
    image4=models.ImageField(upload_to="media2",null=True,blank=True)






    