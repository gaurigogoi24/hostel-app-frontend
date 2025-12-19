import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-admin-hostels-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-hostels-component.html',
  styleUrl: './admin-hostels-component.css',
})

export class AdminHostelsComponent implements OnInit {

  hostels: any[] = [];
  hostelName = '';
  capacity: number = 0;

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadHostels();
  }

  loadHostels() {
    this.adminService.getHostels().subscribe(res => this.hostels = res);
  }

  addHostel() {
    const hostel = {
      name: this.hostelName,
      capacity: this.capacity
    };

    this.adminService.addHostel(hostel).subscribe(() => {
      this.hostelName = '';
      this.capacity = 0;
      this.loadHostels();
    });
  }
}
