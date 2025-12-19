import { Component,OnInit  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-complaints-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './complaints-component.html',
  styleUrl: './complaints-component.css',
})

export class ComplaintsComponent implements OnInit {

  title = '';
  details = '';
  complaints: any[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user')!);
    this.studentService.getComplaints(user.userId).subscribe(res => this.complaints = res);
  }

  submitComplaint() {
    const user = JSON.parse(localStorage.getItem('user')!);

    const complaint = {
      title: this.title,
      description: this.details,
      student: { studentId: user.userId }
    };

    this.studentService.submitComplaint(complaint).subscribe(() => {
      this.title = '';
      this.details = '';
      this.ngOnInit();
    });
  }
}
