import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-dashboard-component',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './student-dashboard-component.html',
  styleUrl: './student-dashboard-component.css',
})

export class StudentDashboardComponent {
  user = JSON.parse(localStorage.getItem('user')!);
}
