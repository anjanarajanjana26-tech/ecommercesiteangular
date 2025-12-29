import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  constructor (private http:HttpClient){}
  getproduct(){//calling  full api

    return this.http.get("https://fakestoreapi.com/products")//get data
  }

  getsingleproducts(id:string)
  {
    return this.http.get(`https://fakestoreapi.com/products/${id}`);


  }
  
}


