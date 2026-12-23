
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly url = environment.apiUrl;

  constructor(private httpClient: HttpClient) { }

  signUp(data: any) {
    return this.httpClient.post(
      `${this.url}/user/signup`,
      data,
      { responseType: 'text' }
    );
  }


  login(data: { email: string; password: string }) {
    return this.httpClient.post<{ token: string }>(
      `${this.url}/user/login`,
      data
    );
  }

}
