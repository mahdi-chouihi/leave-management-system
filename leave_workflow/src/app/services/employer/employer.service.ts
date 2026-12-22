import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../../classes/user/user';
import { Employer } from '../../classes/employer/employer';

@Injectable({ providedIn: 'root' })
export class EmployerService {
  private url = 'http://localhost:8081/employer';
  constructor(private httpclient: HttpClient) {}

  loginEmployer(user: User) {
    return this.httpclient.post<Employer>(`${this.url}/login`, user);
  }

  getBalance(mat: string) {
    return this.httpclient.get<number>(`${this.url}/balance/${mat}`);
  }
}