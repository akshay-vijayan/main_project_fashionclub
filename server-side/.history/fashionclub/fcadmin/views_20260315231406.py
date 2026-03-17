from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework.viewsets import ModelViewSet
from .serializers import ProductSerializer,ProductImageSerializer
from .models import ProductModel,ProductImageModel
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import authentication,permissions
from rest_framework.filters import SearchFilter
# Create your views here.
class ProductModelView(ModelViewSet):
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]
    serializer_class= ProductSerializer
    queryset=ProductModel.objects.all() 
    filter_backends=[SearchFilter]
    search_fields=["productname","discount","brand"]

    @action(methods=["GET"],detail=False)
    def productscount(self,request,*args,**kwargs):
        count=ProductModel.objects.all().count()
        return Response(count) 
    
    @action(methods=["POST"],detail=True)
    def sproduct(self,request,*args,**kwargs):
        pid=kwargs.get("pk")
        mproduct=ProductModel.objects.get(id=pid)
        # print(request.data)
        collection=request.data
        for i in collection:
            c=i["id"]
            if c == int(pid):
                # print(c,pid)
                continue
            sproduct=ProductModel.objects.get(id=c)
            mproduct.similarproduct.add(sproduct)
        return Response("success")
    
    @action(methods=["POST"],detail=True)
    def filteringProducts(self,request,*args,**kwargs):
        ptype=kwargs.get("pk")
        # print(ptype)
        products=ProductModel.objects.filter(productname="tshirt")
        serializer=ProductSerializer(products,many=True)
        product=serializer.data
        fkeys=request.data
        print(fkeys)
        filtered=list(product)
        for key,values in request.data.items():
            print(key,values)
            if not values:
                continue
            elif key=="brand":
                print("working")
                tempbrand=request.data.values()
                rbrand=list(tempbrand)
                rrbrand=rbrand[0]
                temppro=[]
                for i in rrbrand:
                    for p in filtered:
                        if p["brand"]==i:
                            temppro.append(p)           
                filtered=temppro.copy() 

            elif key=="color":
                print("working")
                tempcolor=request.data.values()
                rcolor=list(tempcolor)
                rrcolor=rcolor[1]
                print(rrcolor)
                temppro=[]
                print(filtered)
                # for i in rrcolor:
                #     for p in filtered:
                #         if p["brand"]==i:
                #             temppro.append(p)           
                # filtered=temppro.copy() 

            elif key=="price":
                kprice=int(values)
                def fprice(p):
                    if not p["discount"]:
                        return p["price"]
                    else:
                        rprice=p["price"]-(p["price"]*((p["discount"])/100))
                        return rprice
                if  kprice==499:
                    filtered=[p for p in filtered if fprice(p)<=kprice]
                else:
                    filtered=[p for p in filtered if fprice(p)>=kprice]
            elif key=="discount":
                    kdiscount=int(values)
                    def disc_test(p):
                        if not p.get("discount"):
                            return 0
                        else:
                            return p.get("discount")
                    filtered=[p for p in filtered if disc_test(p)>=kdiscount]    
            else:
                for k in values:
                    filtered=[p  for p in filtered if p.get(key)==k ]                         
        return Response(data=filtered)
        # return Response({"msg":"working"})


class ProductImageMView(ModelViewSet):
    serializer_class=ProductImageSerializer
    queryset=ProductImageModel.objects.all()
    @action(methods=["POST"],detail=True)
    def addproimage(self,request,*args,**kwargs):
        pid=kwargs.get("pk")
        product=ProductModel.objects.get(id=pid)
        print(product)
        serializer=ProductImageSerializer(data=request.data,context={"product":product})
        if serializer.is_valid():
            serializer.save()
            return Response(data=serializer.data)
        else:
            return Response(data=serializer.errors)
    