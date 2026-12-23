import { Component } from '@angular/core';
import { ToastService } from './services/toast.service';

@Component({ selector: 'app-root', templateUrl: './app.component.html', styleUrl: './app.component.css' })
export class AppComponent {
  title = 'leave_workflow';
  constructor(public toast: ToastService) {}
}