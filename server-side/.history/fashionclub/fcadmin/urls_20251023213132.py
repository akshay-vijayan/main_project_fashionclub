from django.urls import path 
from .views import ProductModelView
from rest_framework.routers import DefaultRouter



router=DefaultRouter()
router.register("product",ProductModelView,basename="product")
router.register("productimage",ProductModelView,basename="productimage")


urlpatterns=[





]+router.urls