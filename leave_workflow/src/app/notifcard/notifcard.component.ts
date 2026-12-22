import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from '../services/shared/shared.service';
import { WLeaveService } from '../services/WLeave/wleave.service';
import { DateLeave } from '../classes/dateLeave/date-leave';

@Component({
  selector: 'app-notifcard',
  templateUrl: './notifcard.component.html',
  styleUrls: ['./notifcard.component.css']
})
export class NotifcardComponent {
  daten: DateLeave = new DateLeave();
  nameC = '';
  phrase = '';
  phrase2 = '';
  isAccepted = false;
  isDenied = false;

  constructor(private wLeaveService: WLeaveService,
    private sharedService: SharedService,
    private router: Router) {}

  ngOnInit() {
    const leave = this.sharedService.getnotifcardbymatemp;
    if (!leave?.startLeave || !leave.endLeave) return;
    this.daten = leave;
    const ms = new Date(leave.endLeave).getTime() - new Date(leave.startLeave).getTime();
    this.nameC = `${leave.lnameEmp} ${leave.fnameEmp}`;
    this.phrase = `I am writing to request ${Math.round(ms / 86400000) + 1} day(s) of leave,`;
    this.phrase2 = `from ${leave.startLeave} to ${leave.endLeave}.`;
  }

  accept() { this.decide('Approved'); }

  deny() { this.decide('Denied'); }

  private decide(leaveStatus: string) {
    this.wLeaveService.updatePending({
      matEmp: this.daten.matEmp!,
      matBoss: this.daten.matBoss!,
      leaveStatus,
      daysLeft: ''
    }).subscribe({
      next: () => {
        this.sharedService.notif = [];
        this.router.navigate(['/post-login']);
      },
      error: err => alert(err.error?.message ?? 'Something went wrong, please try again.')
    });
  }
}