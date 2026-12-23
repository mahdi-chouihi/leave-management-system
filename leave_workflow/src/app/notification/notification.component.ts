import { Component } from '@angular/core';
import { DateLeave } from '../classes/dateLeave/date-leave';
import { SharedService } from '../services/shared/shared.service';
import { WLeaveService } from '../services/WLeave/wleave.service';
import { ToastService } from '../services/toast.service';

@Component({ selector: 'app-notification', templateUrl: './notification.component.html', styleUrls: ['./notification.component.css'] })
export class NotificationComponent {
  requests: DateLeave[] = [];

  constructor(private shared: SharedService, private leaves: WLeaveService, private toast: ToastService) {}

  ngOnInit() { this.load(); }

  load() {
    const boss = this.shared.empr?.matBoss;
    if (boss) this.leaves.getPending(boss).subscribe(data => this.requests = data);
  }

  decide(r: DateLeave, leaveStatus: string) {
    this.leaves.updatePending({ matEmp: r.matEmp!, matBoss: r.matBoss!, leaveStatus, daysLeft: '' }).subscribe({
      next: () => { this.toast.show(`Request ${leaveStatus.toLowerCase()}`); this.load(); },
      error: err => this.toast.show(err.error?.message ?? 'Something went wrong', 'error')
    });
  }
}