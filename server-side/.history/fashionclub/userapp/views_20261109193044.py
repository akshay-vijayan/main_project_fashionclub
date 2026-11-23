from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.response import Response
from .models import UserProfile,UserAddress,bag,BagOrder,CustomerOrder,RateAndReview,ReviewModel
from fcadmin.models import ProductModel
from .serializers import UserRegistrationSerilaizer,UserProfileSerializer,UserAddressSerializer,BagSerializer,BagOrderSerializer,CustomerOrderSerializer,RRSerializer,ReviewSerializer
from rest_framework.viewsets import ViewSet,ModelViewSet
from rest_framework import authentication,permissions
from rest_framework.decorators import action
# Create your views here.

class UserRegistrationViewSet(ViewSet):
    def create(self,request,*args,**kwargs):
        serializer=UserRegistrationSerilaizer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)
        
    def destroy(self,request,*args,**kwargs):
        id=kwargs.get("pk") 
        user=User.objects.get(id=id)
        u=user
        user.delete()
        return Response(f"{u.username} is deleted")
        

 
class CustomAuthToken(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data, context={'request': request})  #AuthTokenserilaizer
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, created = Token.objects.get_or_create(user=user)
        is_admin = user.is_staff
        return Response({'token': token.key, 'user_id': user.id, 'username': user.username, 'is_admin': is_admin})

        

class UserProfileModelView(ModelViewSet):

    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    queryset=UserProfile.objects.all()
    serializer_class=UserProfileSerializer

    def create(self,request,*args,**kwargs):
        print(request.user)
        serializer=UserProfileSerializer(data=request.data,context={"user":request.user})
        if serializer.is_valid():
            serializer.save()
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)

    @action(methods=["GET"],detail=True)
    def profileviauser(self,request,*args,**kwargs):
        uid=kwargs.get("pk")
        print("============usermethod activated=========================================")
        
        user=UserProfile.objects.get(user__id=uid)
        serializer=UserProfileSerializer(user)
        return Response(data=serializer.data)
    

    @action(methods=["GET"],detail=False)
    def profilecount(self,request,*args,**kwargs):
            count=UserProfile.objects.all().count()
            # print(count)
            return Response(count)
    
    @action(methods=["POST"],detail=True)
    def wish(self,request,*args,**kwargs):
        pid=kwargs.get("pk")
        product=ProductModel.objects.get(id=pid)
        user=request.user
        ruser=UserProfile.objects.get(user=user)
        ruser.wishlist.add(product)
        return Response("wissshed product added")
    
    @action(methods=["DELETE"],detail=True)
    def removewish(self,request,*args,**kwargs):
        pid=kwargs.get("pk")
        product=ProductModel.objects.get(id=pid)
        user=request.user
        uprofile=UserProfile.objects.get(user=user)
        uprofile.wishlist.remove(product)
        return Response("product removed")

class UserAddressModelView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]
    queryset=UserAddress.objects.all()
    serializer_class=UserAddressSerializer

   
    @action(methods=["POST"],detail=True)
    def uaddresscreation(self,request,*args,**kwargs):
        upid=kwargs.get("pk")
        userprofile=UserProfile.objects.get(id=upid)
        serializer=UserAddressSerializer(data=request.data,context={"userprofile":userprofile})
        if serializer.is_valid():
            serializer.save()
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)

    @action(methods=["GET"],detail=False)
    def uaddressretrieving(self,request,*args,**kwargs):
        ruser=request.user
        userprofile=UserProfile.objects.get(user=ruser)
        res=UserAddress.objects.get(default="DEFAULT",puser=userprofile)
        serializer=UserAddressSerializer(res)
        print(serializer)
        return Response(data=serializer.data)
    
    @action(methods=["GET"],detail=True)
    def loggeduaddress(self,request,*args,**kwargs):
        upid=kwargs.get("pk")
        user=UserProfile.objects.get(id=upid)
        uaddress=UserAddress.objects.filter(puser=user)
        serializer=UserAddressSerializer(uaddress,many=True)
        return Response(data=serializer.data)
    

    @action(methods=["POST"],detail=True)
    def dAddress(self,request,*args,**kwargs):
        aid=kwargs.get("pk")
        ruser=request.user
        profileuser=UserProfile.objects.get(user=ruser)
        print(profileuser)
        try:
            address=UserAddress.objects.get(id=aid)
            count=UserAddress.objects.filter(puser=profileuser).count()
            if count==1:
                address.default="DEFAULT"
                address.save()
                return Response("made it default Address")
            else:
                return Response("already have a default address")
        except UserAddress.DoesNotExist:
               count2=UserAddress.objects.filter(puser=profileuser,default="DEFAULT")
               if not count2:
                    count=UserAddress.objects.filter(puser=profileuser).first()
                    print(count)
                    count.default="DEFAULT"
                    count.save()
                    return Response("made another one default address")
               else:
                    return Response("already have a default address")
                             



        
class UserProfileModelViewSet(ModelViewSet):
    queryset=UserProfile.objects.all()
    serializer_class=UserProfileSerializer

    def create(self, request, *args, **kwargs):
        serializer=UserProfileSerializer(data=request.data,context={"user":request.user})
        if serializer.is_valid():
            serializer.save()
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)
        

class BagModelView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]



    queryset=bag.objects.all()
    serializer_class=BagSerializer


    @action(methods=["POST"],detail=True)
    def bagitem(self,request,*args,**kwargs):
        pid=kwargs.get("pk")
        products=ProductModel.objects.get(id=pid)
        user=request.user
        ruser=UserProfile.objects.get(user=user)
        serializer=BagSerializer(data=request.data,context={"user":ruser,"product":products})
        if serializer.is_valid():
            serializer.save()
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)


    @action(methods=["DELETE"],detail=True)
    def allitems(self,request,*args,**kwargs):
        user=kwargs.get("pk")
        print(user)
        bagitems=bag.objects.filter(userprofile=user)
        bagitems.delete()
        return Response("All items got Deleted")
    
    @action(methods=["GET"],detail=True)
    def userbag(self,request,*args,**kwargs):
        id=kwargs.get("pk")
        puser=UserProfile.objects.get(id=id)
        bitems=bag.objects.filter(userprofile=puser)
        serializer=BagSerializer(bitems,many=True)
        return Response(data=serializer.data)
    

    @action(methods=["POST"],detail=True)
    def bOConnection(self,request,*args,**kwargs):
        order_id=kwargs.get("pk")
        order=CustomerOrder.objects.get(id=order_id)
        # print(f"user:{order.puser}")
        bagitems=bag.objects.filter(userprofile=order.puser)
        for i in bagitems:
            i.corder=order
            i.save()

        # print(bagitems)
        # serializer=BagSerializer(bagitems,many=True)
        # return Response(data=serializer.data)
        return Response("done")

        

class BagOrderView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=BagOrderSerializer
    queryset=BagOrder.objects.all()

    @action(methods=["POST"],detail=True)
    def rowCreation(self,request,*args,**kwargs):
        upid=kwargs.get("pk")
        userprofile=UserProfile.objects.get(id=upid)
        print(userprofile)
        bagitems=bag.objects.filter(userprofile=userprofile)
        # for i in bagitems:
        #     print(i.userprofile,i.product.brand)
       
        # print(bagitems)
        # bitem=[]
        for i in bagitems:
            user=i.userprofile
            product=i.product
          
            corder=i.corder
            size=i.size
            count=i.count
            damount=i.damount
            total_amount=i.total_amount        
            print(f"user:{user},product:{product},count:{count},size:{size},damount:{damount},total_amount:{total_amount}")
            serializer=BagOrderSerializer(data=request.data,context={"user":user,"product":product,"corder":corder,"size":size,"count":count,"damount":damount,"total_amount":total_amount})
            if serializer.is_valid():
                serializer.save()
            else:
                print("failed")
                return Response("failed")
        # return Response("worked")
        return Response("success")
    
class CustomerOrderView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=CustomerOrderSerializer
    queryset=CustomerOrder.objects.all()

    @action(methods=["GET"],detail=True)
    def getOrder(self,request,*args,**kwargs):
        upid=kwargs.get("pk")
        userprofile=UserProfile.objects.get(id=upid)
        orders=CustomerOrder.objects.filter(puser=userprofile)
        s=CustomerOrderSerializer(orders,many=True)
        return Response(data=s.data)
    

    @action(methods=["POST"],detail=True)
    def delivered(self,request,*args,**kwargs):
        oid=kwargs.get("pk")
        order=CustomerOrder.objects.get(id=oid)
        order.status="Delivered"
        order.save()
        return Response({"msg":"Delivered"})

    @action(methods=["GET"],detail=False)
    def orderCount(self,request,*args,**kargs):
        c=CustomerOrder.objects.all().count()
        return Response(c)

    
class RRModelView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=RRSerializer
    queryset=RateAndReview.objects.all()

    @action(methods=["POST"],detail=True)
    def rate(self,request,*args,**kwargs):
        pid=kwargs.get("pk")
        product=ProductModel.objects.get(id=pid)
        ruser=request.user
        user=UserProfile.objects.get(user=ruser)
        print(user)
        # rate=request.data.get("rate")
        serializer=RRSerializer(data=request.data,context={"product":product,"user":user})
        if serializer.is_valid():
            serializer.save()
            return Response(data=serializer.data)
        return Response(data=serializer.errors)
    

class ReviewMView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=ReviewSerializer
    queryset=ReviewModel.objects.all()

    @action(methods=["POST"],detail=True)
    def review(self,request,*args,**kwargs):
        pid=kwargs.get("pk")
        product=ProductModel.objects.get(id=pid)
        ruser=request.user
        user=UserProfile.objects.get(user=ruser)
        print(user)
        serializer=ReviewSerializer(data=request.data,context={"product":product,"user":user})
        if serializer.is_valid():
            serializer.save()
            return Response(data=serializer.data)
        return Response(data=serializer.errors)
