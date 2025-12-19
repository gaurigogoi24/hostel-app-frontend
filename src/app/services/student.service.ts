import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private base = 'http://localhost:8080/student';
  private admin = 'http://localhost:8080/admin';

  constructor(private http: HttpClient) {}

  /** HOSTELS **/
  getHostels(): Observable<any[]> {
    return this.http.get<any[]>(`${this.admin}/hostels`);
  }

  /** ROOM APPLICATION **/
  applyRoom(studentId: number, hostelId: number): Observable<any> {
    return this.http.post(`${this.base}/apply?studentId=${studentId}&hostelId=${hostelId}`, {});
  }

  /** PAYMENT SUBMISSION **/
  submitPayment(data: any): Observable<any> {
    return this.http.post(`${this.base}/payment`, data);
  }

  /** COMPLAINTS **/
  submitComplaint(data: any): Observable<any> {
    return this.http.post(`${this.base}/complaint`, data);
  }

  getComplaints(studentId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/complaints/${studentId}`);
  }
}
