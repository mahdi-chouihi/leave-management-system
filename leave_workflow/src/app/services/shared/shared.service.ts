import { Injectable } from '@angular/core';
import { Employee } from '../../classes/employee/employee';
import { Employer } from '../../classes/employer/employer';
import { DateLeave } from '../../classes/dateLeave/date-leave';

@Injectable({ providedIn: 'root' })
export class SharedService {
  dataS = false;
  wdaypend: DateLeave | null = null;
  emp: Employee | null = null;
  empr: Employer | null = null;
  notif: DateLeave[] = [];
  getnotifcardbymatemp: DateLeave | null = null;

  constructor() {
    if (typeof sessionStorage === 'undefined') return;
    const saved = JSON.parse(sessionStorage.getItem('session') ?? 'null');
    if (saved) {
      this.emp = saved.emp;
      this.empr = saved.empr;
      this.dataS = !!(this.emp || this.empr);
    }
  }

  updateData(value: boolean) { this.dataS = value; }

  updateemp(emp: Employee | null) {
    this.emp = emp;
    this.save();
  }

  updateempr(empr: Employer | null) {
    this.empr = empr;
    this.save();
  }

  logout() {
    this.dataS = false;
    this.emp = this.empr = this.getnotifcardbymatemp = this.wdaypend = null;
    this.notif = [];
    sessionStorage.removeItem('session');
  }

  private save() {
    sessionStorage.setItem('session', JSON.stringify({ emp: this.emp, empr: this.empr }));
  }
}