import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../classes/user/user';
import { SharedService } from '../services/shared/shared.service';
import { EmployeeService } from '../services/employee/employee.service';
import { EmployerService } from '../services/employer/employer.service';
import { ToastService } from '../services/toast.service';

@Component({ selector: 'app-login', templateUrl: './login.component.html', styleUrls: ['./login.component.css'] })
export class LoginComponent {
  user = new User();

  constructor(private router: Router, private employees: EmployeeService,
    private employers: EmployerService, private shared: SharedService, private toast: ToastService) {}

  onSubmit() {
    const fail = () => this.toast.show('Invalid credentials', 'error');
    const done = () => {
      this.shared.updateData(true);
      this.router.navigate(['/post-login']);
    };
    if (this.user.username.startsWith('E')) {
      this.employees.loginEmployee(this.user).subscribe({
        next: data => { this.shared.updateempr(null); this.shared.updateemp(data); done(); },
        error: fail
      });
    } else if (this.user.username.startsWith('B')) {
      this.employers.loginEmployer(this.user).subscribe({
        next: data => { this.shared.updateemp(null); this.shared.updateempr(data); done(); },
        error: fail
      });
    } else fail();
  }
}