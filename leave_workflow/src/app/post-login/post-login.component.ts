import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../services/shared/shared.service';
import { WLeaveService } from '../services/WLeave/wleave.service';

@Component({
  selector: 'app-post-login',
  templateUrl: './post-login.component.html',
  styleUrls: ['./post-login.component.css']
})
export class PostLoginComponent {
  showIcon = false;
  name = '';

  constructor(private router: Router,
    private sharedService: SharedService,
    private wLeaveService: WLeaveService) {}
    get pendingCount() { return this.sharedService.notif.length; }
    get initials() {
    const { emp, empr } = this.sharedService;
    const first = emp?.fnameEmp ?? empr?.fnameBoss ?? '';
    const last = emp?.lnameEmp ?? empr?.lnameBoss ?? '';
    return (first.charAt(0) + last.charAt(0)).toUpperCase();
  }
  ngOnInit() {
    const { emp, empr } = this.sharedService;
    if (emp) this.name = `${emp.fnameEmp} ${emp.lnameEmp}`;
    if (empr) {
      this.name = `${empr.fnameBoss} ${empr.lnameBoss}`;
      this.showIcon = true;
      this.wLeaveService.getPending(empr.matBoss!)
        .subscribe(data => this.sharedService.notif = data);
    }
  }

  navigateToLeaveForm() { this.router.navigate(['/leave-form']); }

  navigateToStatusCheck() { this.router.navigate(['/status-check']); }

  logout() {
    this.sharedService.logout();
    this.router.navigate(['/login']);
  }
}