import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentService } from '../services/student.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-apply-room-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './apply-room-component.html',
  styleUrls: ['./apply-room-component.css'],
})
export class ApplyRoomComponent implements OnInit {

  hostels: any[] = [];
  selectedHostel: number = 0;
  loading = false;
  message:any;
  constructor(
    private service: StudentService,
    private toast: ToastService
  ) {}

  ngOnInit() {
    this.service.getHostels().subscribe(res => {
      this.hostels = res;
    });
  }

  apply() {
    const user = JSON.parse(localStorage.getItem('user')!);

    if (!this.selectedHostel) {
      this.toast.error('Please select a hostel');
      return;
    }

    this.loading = true;

    this.service.applyRoom(user.userId, this.selectedHostel).subscribe({
      next: () => {
        this.loading = false;
        this.toast.success('Room application submitted!');
        this.selectedHostel = 0;
        this.message="Room application submitted!";
      },
      error: () => {
        this.loading = false;
        this.toast.error('Something went wrong. Try again.');
      }
    });
  }
}
