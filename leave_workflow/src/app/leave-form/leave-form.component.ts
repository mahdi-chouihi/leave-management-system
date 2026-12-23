import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../services/shared/shared.service';
import { DateLeave } from '../classes/dateLeave/date-leave';
import { WLeaveService } from '../services/WLeave/wleave.service';
import { EmployeeService } from '../services/employee/employee.service';
import { EmployerService } from '../services/employer/employer.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-leave-form',
  templateUrl: './leave-form.component.html',
  styleUrls: ['./leave-form.component.css']
})
export class LeaveFormComponent {
  dateS: DateLeave = new DateLeave();
  days = '';
  minStartDate = new Date();
  unselectableRanges: { start: Date; end: Date }[] = [];
  statpend = true;

  constructor(private router: Router, private toast: ToastService,
    private sharedService: SharedService,
    private wLeaveService: WLeaveService,
    private employeeservice: EmployeeService,
    private employerservice: EmployerService) {}

  ngOnInit() {
    this.minStartDate.setDate(this.minStartDate.getDate() + 2);
    this.minStartDate.setHours(0, 0, 0, 0);
    this.loadUser();
    this.disableDates();
  }

  loadUser() {
    const emp = this.sharedService.emp;
    const boss = this.sharedService.empr;

    if (emp?.matEmp) {
      this.dateS.matEmp = emp.matEmp;
      this.dateS.fnameEmp = emp.fnameEmp;
      this.dateS.lnameEmp = emp.lnameEmp;
      this.employeeservice.getBalance(emp.matEmp).subscribe(n => this.showBalance(n));
    } else if (boss?.matBoss) {
      this.dateS.matEmp = boss.matBoss;
      this.dateS.fnameEmp = boss.fnameBoss;
      this.dateS.lnameEmp = boss.lnameBoss;
      this.employerservice.getBalance(boss.matBoss).subscribe(n => this.showBalance(n));
    }
  }

  showBalance(left: number) {
    this.days = `you have ${left} ${left === 1 ? 'day' : 'days'} left`;
  }

  disableDates() {
    if (!this.dateS.matEmp) return;
    this.wLeaveService.getWLeaveEmp(this.dateS.matEmp).subscribe({
      next: data => {
        for (const leave of data) {
          if (leave.leaveStatus === 'Pending') this.statpend = false;
          if (leave.startLeave && leave.endLeave && leave.leaveStatus !== 'Denied') {
            const start = new Date(leave.startLeave);
            start.setDate(start.getDate() - 1);
            this.unselectableRanges.push({ start, end: new Date(leave.endLeave) });
          }
        }
      },
      error: () => this.toast.show('Could not load dates', 'error')
    });
  }

  isDateDisabled = (date: Date | null): boolean => {
    if (!date) return false;
    return !this.unselectableRanges.some(r => date > r.start && date < r.end);
  };

  submitForm() {
    if (!this.statpend) {
      this.toast.show('You already have a pending request', 'error');
      return;
    }
    const request: any = {
      ...this.dateS,
      startLeave: this.toDay(this.dateS.startLeave!),
      endLeave: this.toDay(this.dateS.endLeave!)
    };
    this.wLeaveService.insertWLeave(request).subscribe({
      next: () => { this.toast.show('Request sent'); this.router.navigate(['/post-login']); },
      error: err => this.toast.show(err.error?.message ?? 'Something went wrong', 'error')
    });
  }

  private toDay(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }
}