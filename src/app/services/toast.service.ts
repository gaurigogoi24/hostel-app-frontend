import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  message = signal('');
  show = signal(false);

  success(msg: string) {
    this.message.set(msg);
    this.show.set(true);
    setTimeout(() => this.show.set(false), 2000);
  }

  error(msg: string) {
    this.message.set(msg);
    this.show.set(true);
    setTimeout(() => this.show.set(false), 2500);
  }
}
