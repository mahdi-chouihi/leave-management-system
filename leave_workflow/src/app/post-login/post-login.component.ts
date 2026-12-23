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
  ngOnInit() {
    const { emp, empr } = this.sharedService;
    if (emp) this.name = `${emp.lnameEmp} ${emp.fnameEmp}`;
    if (empr) {
      this.name = `${empr.lnameBoss} ${empr.fnameBoss}`;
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