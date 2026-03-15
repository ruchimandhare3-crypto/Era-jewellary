import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customerorder } from '../models/customerorder';
import url from './serverurl';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerorderService {

  constructor(private http:HttpClient) { }

  /**
   * Fetch all customer orders (server should return list of orders).
   */
  getOrders(): Observable<Customerorder[]> {
    return this.http.get<Customerorder[]>(url + "/Customerorder");
  }

  /**
   * Alias used by legacy components.
   */
  getallemps(): Observable<Customerorder[]> {
    return this.getOrders();
  }

  /**
   * Create a new customer order.
   */
  addem(ad: any): Observable<any> {
    return this.http.post<any>(url + "/Customerorder", ad);
  }

  del(id:any):Observable<any>
  {
    return this.http.delete(url + "/Customerorder/" + id);
  }

  deleteCart(id:any):Observable<any>
  {
    return this.http.delete(url + "/cart/" + id);
  }

  update(id:any,ad:Customerorder):Observable<Customerorder>
  {
    return this.http.put<Customerorder>(url + "/Customerorder/" + id, ad);
  }

  search(id:any):Observable<Customerorder>
  {
    return this.http.get<Customerorder>(url + "/Customerorder/" + id);
  }

}