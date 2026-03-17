from django.urls import path
# from rest_framework.authtoken import views as tik
from .views import UserRegistrationViewSet,UserProfileModelView,CustomAuthToken,UserAddressModelView,BagModelView,BagOrderView,CustomerOrderView,RRModelView,ReviewMView
from rest_framework.routers import DefaultRouter
router=DefaultRouter()
router.register("userregistration",UserRegistrationViewSet,basename="userregistration")
router.register("userprofile",UserProfileModelView,basename="userprofile")
router.register("useraddress",UserAddressModelView,basename="useraddress")
router.register("bag",BagModelView,basename="bag")
router.register("bagorder",BagOrderView,basename="bagorder")
router.register("customerorder",CustomerOrderView,basename="customerorder")
router.register("productrating",RRModelView,basename="rating")
router.register("productreview",RRModelView,basename="review")
urlpatterns=[
    
      # path("temtoken",tik.obtain_auth_token),
      path("token",CustomAuthToken.as_view(),name="token")


      ]+router.urls