import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-admin-rooms-component',
   standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-rooms-component.html',
  styleUrl: './admin-rooms-component.css',
})

export class AdminRoomsComponent implements OnInit {

  hostels: any[] = [];
  rooms: any[] = [];

  selectedHostelId: number | null = null;
  roomNumber: number | null = null;
  capacity:number | null=null;
  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadHostels();
    this.loadRooms();
  }

  /** GET HOSTELS **/
  loadHostels() {
    this.adminService.getHostels()
      .subscribe(res => this.hostels = res);
  }

  /** GET ROOMS **/
  loadRooms() {
    this.adminService.getRooms()
      .subscribe(res => this.rooms = res);
  }

  /** ADD ROOM **/
  addRoom() {
    if (!this.selectedHostelId) {
      alert("Please select a hostel.");
      return;
    }

    if (!this.roomNumber || this.roomNumber <= 0) {
      alert("Please enter a valid room number.");
      return;
    }

    const payload = {
      hostel: { hostelId: this.selectedHostelId },
      roomNumber: this.roomNumber,
      capacity:this.capacity
    };

    this.adminService.addRoom(payload).subscribe(() => {
      alert("Room added successfully!");
      this.roomNumber = null;
      this.selectedHostelId = null;
      this.loadRooms();
    });
  }
}
