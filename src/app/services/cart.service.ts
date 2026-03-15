import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Cart } from '../models/cart';
import url from './serverurl';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  deleteCart(id: number) {
    return this.del(id);
  }
  getCartByEmail(email: string) {
    return this.findAllByEmailid(email);
  }

  constructor(private http: HttpClient) { }

  getallemps(): Observable<Cart[]> {
    return this.http.get<Cart[]>(url + "/cart")
  }

  addem(ad: any): Observable<any> {
    console.log('📤 CartService.addem() sending:', ad);
    return this.http.post<any>(url + "/cart", ad)
  }

  del(id: any): Observable<any> {
    return this.http.delete(url + "/cart/" + id)
  }

  update(id: any, ad: Cart): Observable<Cart> {
    return this.http.put<Cart>(url + "/cart/" + id, ad)
  }

  search(id: any): Observable<Cart> {
    return this.http.get<Cart>(url + "/cart/" + id)
  }

  findAllByEmailid(em: any): Observable<Cart[]> {
    return this.http.get<Cart[]>(url + "/cart").pipe(
      map((carts: Cart[]) => carts.filter((c) => c.emailid === em))
    );
  }
}