import { Component } from '@angular/core';
import { DateLeave } from '../classes/dateLeave/date-leave';
import { SharedService } from '../services/shared/shared.service';
import { WLeaveService } from '../services/WLeave/wleave.service';

@Component({ selector: 'app-status-check', templateUrl: './status-check.component.html', styleUrl: './status-check.component.css' })
export class StatusCheckComponent {
  history: DateLeave[] = [];

  constructor(private leaves: WLeaveService, private shared: SharedService) {}

  ngOnInit() {
    const mat = this.shared.emp?.matEmp ?? this.shared.empr?.matBoss;
    if (mat) this.leaves.getWLeaveEmp(mat).subscribe(data =>
      this.history = data.sort((a, b) => String(b.startLeave).localeCompare(String(a.startLeave))));
  }
}