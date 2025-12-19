import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../services/student.service';


@Component({
  selector: 'app-payment-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-component.html',
  styleUrl: './payment-component.css',
})


export class PaymentComponent implements OnInit {

  transactionId: string = '';
  utr: string = '';
  date: string = '';
  time: string = '';

  studentId: number = 0;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user')!);
    this.studentId = user.userId;  // from backend modified login response
  }

  /** SUBMIT PAYMENT **/
  submitPayment() {

    // Basic validation
    if (!this.transactionId.trim() || !this.utr.trim() || !this.date || !this.time) {
      alert("Please fill all fields before submitting.");
      return;
    }

    const payload = {
      transactionId: this.transactionId,
      utr: this.utr,
      date: this.date,
      time: this.time,
      student: { studentId: this.studentId }
    };

    this.studentService.submitPayment(payload).subscribe({
      next: () => {
        alert("Payment details submitted!");
        this.resetForm();
      },
      error: () => {
        alert("Failed to submit payment. Try again.");
      }
    });

  }

  /** RESET FORM AFTER SUBMISSION **/
  resetForm() {
    this.transactionId = '';
    this.utr = '';
    this.date = '';
    this.time = '';
  }
}
