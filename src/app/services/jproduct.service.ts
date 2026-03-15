import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Jproduct } from '../models/jproduct';
import url from './serverurl';

@Injectable({
  providedIn: 'root'
})
export class JproductService {
constructor(private http:HttpClient) { }
  getallemps():Observable<Jproduct[]>
  {
    return this.http.get<Jproduct[]>(url+"/jproduct")
  }
  addem(ad:Jproduct):Observable<Jproduct>
  {
    return this.http.post<Jproduct>(url+"/jproduct",ad)
  }
  del(id:any):Observable<any>
  {
        return this.http.delete(url+"/jproduct/"+id)
  
  }
  update(id:any,ad:Jproduct):Observable<Jproduct>
  {
    return this.http.put<Jproduct>(url+"/jproduct/"+id,ad)
  }
  search(id:any):Observable<Jproduct>
  {
    return this.http.get<Jproduct>(url+"/jproduct/"+id)
  }
  
}
