import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../services/shared/shared.service';
import { DateLeave } from '../classes/dateLeave/date-leave';
import { WLeaveService } from '../services/WLeave/wleave.service';
import { EmployeeService } from '../services/employee/employee.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'leave-update',
  templateUrl: './leave-update.component.html',
  styleUrl: './leave-update.component.css'
})
export class LeaveUpdateComponent {
  dateS: DateLeave = new DateLeave();
  days = '';
  minStartDate = new Date();
  unselectableRanges: { start: Date; end: Date }[] = [];

  constructor(private router: Router, private toast: ToastService,
    private sharedService: SharedService,
    private wLeaveService: WLeaveService,
    private employeeservice: EmployeeService) {}

  ngOnInit() {
    this.minStartDate.setDate(this.minStartDate.getDate() + 2);
    this.minStartDate.setHours(0, 0, 0, 0);

    const emp = this.sharedService.emp;
    if (!emp?.matEmp) return;

    this.dateS.matEmp = emp.matEmp;
    this.dateS.fnameEmp = emp.fnameEmp;
    this.dateS.lnameEmp = emp.lnameEmp;

    this.employeeservice.getBalance(emp.matEmp).subscribe(n => this.loadLeaves(n));
  }

  loadLeaves(balance: number) {
    this.days = `you have ${balance} ${balance === 1 ? 'day' : 'days'} left`;
    this.wLeaveService.getWLeaveEmp(this.dateS.matEmp!).subscribe({
      next: data => {
        for (const leave of data) {
          if (leave.leaveStatus === 'Approved' && leave.startLeave && leave.endLeave) {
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