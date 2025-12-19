import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar-component/navbar-component'; 
import { SidebarComponent } from '../sidebar-component/sidebar-component';
import { CommonModule } from '@angular/common';
import { ToastComponent } from "../toast.component/toast.component";
import { SidebarAdminComponent } from '../admin-sidebar.component/admin-sidebar.component';

@Component({
  selector: 'app-layout-component',
  standalone: true,
  imports: [
    RouterModule,
    NavbarComponent,
    SidebarComponent,
    CommonModule,
    ToastComponent,
    SidebarAdminComponent
],
  templateUrl: './layout-component.html',
  styleUrl: './layout-component.css',
})

export class LayoutComponent {
  role = '';

  constructor() {
    const user = JSON.parse(localStorage.getItem("user")!);
    this.role = user?.role || '';
  }
}
