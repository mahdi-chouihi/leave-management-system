import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  message = '';
  type = 'success';
  private timer: any;

  show(message: string, type: 'success' | 'error' = 'success') {
    clearTimeout(this.timer);
    this.message = message;
    this.type = type;
    this.timer = setTimeout(() => this.message = '', 4000);
  }
}