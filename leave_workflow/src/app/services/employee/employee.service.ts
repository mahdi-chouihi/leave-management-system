import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../../classes/user/user';
import { Employee } from '../../classes/employee/employee';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private url = 'http://localhost:8081/employee';
  constructor(private httpclient: HttpClient) {}

  loginEmployee(user: User) {
    return this.httpclient.post<Employee>(`${this.url}/login`, user);
  }

  getBalance(mat: string) {
    return this.httpclient.get<number>(`${this.url}/balance/${mat}`);
  }
}