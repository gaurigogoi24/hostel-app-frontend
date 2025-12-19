import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private admin = 'http://localhost:8080/admin';

  constructor(private http: HttpClient) { }

  /** APPLICATIONS **/
  getApplications(): Observable<any[]> {
    return this.http.get<any[]>(`${this.admin}/applications`);
  }

  approve(appId: number, roomId: number): Observable<any> {
    return this.http.put(`${this.admin}/application/${appId}/approve?roomId=${roomId}`, {});
  }

  reject(appId: number): Observable<any> {
    return this.http.put(`${this.admin}/application/${appId}/reject`, {});
  }

  /** ROOMS **/
  getRooms(): Observable<any[]> {
    return this.http.get<any[]>(`${this.admin}/rooms`);
  }

  addRoom(data: any): Observable<any> {
    return this.http.post(`${this.admin}/rooms`, data);
  }

  /** HOSTELS **/
  getHostels(): Observable<any[]> {
    return this.http.get<any[]>(`${this.admin}/hostels`);
  }

  addHostel(data: any): Observable<any> {
    return this.http.post(`${this.admin}/hostels`, data);
  }

  /** COMPLAINT HANDLING **/
  updateComplaintStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.admin}/complaint/${id}?status=${status}`, {});
  }
}
