import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast" *ngIf="toast.show()">
      {{ toast.message() }}
    </div>
  `,
  styleUrl: './toast.component.css',
})


export class ToastComponent {
  constructor(public toast: ToastService) {}
}
