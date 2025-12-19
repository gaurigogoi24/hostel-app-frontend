import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin.service';


@Component({
  selector: 'app-admin-applications-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-applications-component.html',
  styleUrl: './admin-applications-component.css',
})

export class AdminApplicationsComponent implements OnInit {

  applications: any[] = [];

  // UI rooms dropdown values (1–10)
  rooms = Array.from({ length: 10 }, (_, i) => i + 1);

  // store selected room for each application
  selectedRoom: { [key: number]: number } = {};

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.adminService.getApplications().subscribe(res => {
      this.applications = res;
    });
  }

  approve(applicationId: number) {
    const roomId = this.selectedRoom[applicationId];

    if (!roomId) {
      alert("Please select a room before approving.");
      return;
    }

    this.adminService.approve(applicationId, roomId)
      .subscribe(() => this.load());
  }

  reject(applicationId: number) {
    this.adminService.reject(applicationId)
      .subscribe(() => this.load());
  }
}
