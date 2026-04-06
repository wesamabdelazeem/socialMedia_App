import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RegisterService {
  private readonly httpClient=inject(HttpClient)


  registerUserData(data:Object):Observable<any>{
    return this.httpClient.post('https://linked-posts.routemisr.com/users/signup',data)
  }

  loginUserData(data:Object):Observable<any>{
    return this.httpClient.post('https://linked-posts.routemisr.com/users/signin',data)
  }

  

  
}
