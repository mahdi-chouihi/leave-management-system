import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../services/shared/shared.service';
import { DateLeave } from '../classes/dateLeave/date-leave';
import { WLeaveService } from '../services/WLeave/wleave.service';
import { EmployeeService } from '../services/employee/employee.service';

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

  constructor(private router: Router,
    private sharedService: SharedService,
    private wLeaveService: WLeaveService,
    private employeeservice: EmployeeService) {}

  ngOnInit() {
    this.minStartDate.setDate(this.minStartDate.getDate() + 2);
    this.minStartDate.setHours(0, 0, 0, 0);

    const emp = this.sharedService.emp;
    if (!emp?.matEmp || !emp.passEmp) return;

    this.dateS.matEmp = emp.matEmp;
    this.dateS.fnameEmp = emp.fnameEmp;
    this.dateS.lnameEmp = emp.lnameEmp;

    this.employeeservice.loginEmployee({ username: emp.matEmp, password: emp.passEmp })
      .subscribe((user: any) => this.loadLeaves(user.daysLeft));
  }

  loadLeaves(balance: number) {
    this.wLeaveService.getWLeaveEmp(this.dateS.matEmp!).subscribe({
      next: data => {
        for (const leave of data) {
          if (!leave.startLeave || !leave.endLeave) continue;
          const start = new Date(leave.startLeave);
          const end = new Date(leave.endLeave);

          if (leave.leaveStatus === 'Pending') {
            // these days come back when the request is replaced
            balance += Math.round((end.getTime() - start.getTime()) / 86400000) + 1;
          } else if (leave.leaveStatus === 'Approved') {
            start.setDate(start.getDate() - 1);
            this.unselectableRanges.push({ start, end });
          }
        }
        this.days = `you have ${balance} ${balance === 1 ? 'day' : 'days'} left`;
      },
      error: () => alert('Fetching dates went wrong, please try again.')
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
      next: () => this.router.navigate(['/post-login']),
      error: err => alert(err.error?.message ?? 'Something went wrong, please try again.')
    });
  }

  private toDay(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }
}