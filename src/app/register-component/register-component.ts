import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router,RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register-component',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterLink],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css',
})


export class RegisterComponent {

  name = '';
  email = '';
  phone = '';
  password = '';
  course = '';
  year: number | null = null;
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    if (!this.name || !this.email || !this.password) {
      this.message = 'All fields are required';
      return;
    }

    const data = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      password: this.password,
      role: 'STUDENT',
      course: this.course,
      year: this.year
    };

    this.auth.register(data).subscribe({
      next: () => {
        alert('Registration successful!');
        this.router.navigate(['/login']);
      },
      error: () => this.message = 'Registration failed. Email may already exist.'
    });
  }
}

