import { Routes } from '@angular/router';

// Auth
import { LoginComponent } from './login-component/login-component';

// Student components
import { StudentDashboardComponent } from './student-dashboard-component/student-dashboard-component';
import { ApplyRoomComponent } from './apply-room-component/apply-room-component';
import { PaymentComponent } from './payment-component/payment-component';
import { ComplaintsComponent } from './complaints-component/complaints-component';

// Admin components
import { AdminApplicationsComponent } from './admin-applications-component/admin-applications-component';
import { AdminRoomsComponent } from './admin-rooms-component/admin-rooms-component';
import { AdminHostelsComponent } from './admin-hostels-component/admin-hostels-component';

// Layout
import { LayoutComponent } from './layout-component/layout-component';
import { RegisterComponent } from './register-component/register-component';
import { AdminDashboardComponent } from './admin-dashboard.component/admin-dashboard.component';

export const routes: Routes = [

  // Login
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Layout wrapper for authenticated routes
  {
    path: '',
    component: LayoutComponent,
    children: [

      // Student
      { path: 'student/dashboard', component: StudentDashboardComponent,runGuardsAndResolvers: 'always' },
      { path: 'student/apply-room', component: ApplyRoomComponent,runGuardsAndResolvers: 'always' },
      { path: 'student/payment', component: PaymentComponent,runGuardsAndResolvers: 'always' },
      { path: 'student/complaints', component: ComplaintsComponent,runGuardsAndResolvers: 'always' },

      // Admin
      { path: 'admin/applications', component: AdminApplicationsComponent,runGuardsAndResolvers: 'always' },
      { path: 'admin/rooms', component: AdminRoomsComponent,runGuardsAndResolvers: 'always' },
      { path: 'admin/hostels', component: AdminHostelsComponent,runGuardsAndResolvers: 'always' },
      { path: 'admin/dashboard', component: AdminDashboardComponent,runGuardsAndResolvers: 'always' },

    ]
  },

  // Default redirect
  { path: '**', redirectTo: 'login' }
];
