import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="nav" *ngIf="auth.isAuthenticated()">
      <div class="nav-inner">
        <div class="top-row">
          <a [routerLink]="auth.isAdmin() ? '/dashboard' : '/student-home'" class="logo">
            <div class="logo-mark">●</div>
            <div class="logo-copy">
              <span class="logo-title">Academy Flow</span>
              <span class="logo-sub">Student Platform</span>
            </div>
          </a>
          <div class="user-pill">
            <div class="user-avatar">{{ getInitials() }}</div>
            <div class="user-meta">
              <span class="user-name">{{ auth.getStoredName() }}</span>
              <span class="user-role">{{ auth.getRole() }}</span>
            </div>
          </div>
          <button class="btn-logout" (click)="logout()" title="Logout">
            <span class="logout-icon">⎋</span> Logout
          </button>
        </div>
        <div class="links-strip" *ngIf="auth.isAdmin()">
          <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Dashboard</a>
          <a routerLink="/students" routerLinkActive="active">Students</a>
          <a routerLink="/departments" routerLinkActive="active">Departments</a>
          <a routerLink="/courses" routerLinkActive="active">Courses</a>
        </div>
        <div class="links-strip" *ngIf="auth.isStudent()">
          <a routerLink="/student-home" routerLinkActive="active">Home</a>
          <a routerLink="/student-profile" routerLinkActive="active">Profile</a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .nav {
      background: linear-gradient(160deg, #ffffff 0%, #faf8ff 65%, #f3ecff 100%);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid rgba(124, 58, 237, 0.14);
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 8px 26px rgba(124, 58, 237, 0.12);
    }
    .nav-inner {
      max-width: 1240px;
      margin: 0 auto;
      padding: 12px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .top-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    .logo:hover {
      transform: translateY(-1px);
      opacity: 0.92;
    }
    .logo-mark {
      width: 42px;
      height: 42px;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 16px;
      box-shadow: 0 6px 16px rgba(124, 58, 237, 0.35);
    }
    .logo-copy {
      display: flex;
      flex-direction: column;
      line-height: 1.1;
    }
    .logo-title {
      font-weight: 900;
      font-size: 18px;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .logo-sub {
      color: #7c3aed;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      font-weight: 700;
    }
    .links-strip {
      display: flex;
      gap: 6px;
      padding: 6px;
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.07) 0%, rgba(168, 85, 247, 0.05) 100%);
      border: 1px solid rgba(124, 58, 237, 0.16);
      border-radius: 12px;
      width: fit-content;
    }
    .links-strip a {
      padding: 9px 14px;
      text-decoration: none;
      color: #6b7280;
      font-size: 14px;
      font-weight: 700;
      border-radius: 8px;
      transition: all 0.25s ease;
    }
    .links-strip a:hover {
      color: #7c3aed;
      background: rgba(255, 255, 255, 0.75);
      transform: translateY(-1px);
    }
    .links-strip a.active {
      color: #ffffff;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      box-shadow: 0 6px 16px rgba(124, 58, 237, 0.28);
    }
    .user-pill {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 12px;
      background: rgba(255, 255, 255, 0.7);
      border-radius: 12px;
      border: 1px solid rgba(124, 58, 237, 0.14);
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.09);
    }
    .user-avatar {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
      font-size: 12px;
    }
    .user-meta {
      display: flex;
      flex-direction: column;
      text-align: left;
    }
    .user-name {
      font-size: 13px;
      font-weight: 700;
      color: #1f2937;
    }
    .user-role {
      font-size: 11px;
      color: #7c3aed;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }
    .btn-logout {
      padding: 10px 16px;
      border: 1px solid rgba(124, 58, 237, 0.2);
      border-radius: 10px;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      color: white;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .btn-logout:hover {
      box-shadow: 0 4px 16px rgba(124, 58, 237, 0.4);
      transform: translateY(-2px);
    }
    .logout-icon {
      font-size: 14px;
    }
    @media (max-width: 768px) {
      .nav-inner { padding: 10px 14px; }
      .top-row { gap: 8px; }
      .user-meta { display: none; }
      .logo-title { font-size: 16px; }
      .links-strip { width: 100%; overflow-x: auto; }
      .links-strip a { padding: 8px 10px; font-size: 12px; white-space: nowrap; }
      .btn-logout { padding: 8px 12px; }
    }
  `]
})
export class NavbarComponent {
  constructor(public auth: AuthService, private router: Router) {}
  getInitials(): string { return (this.auth.getStoredName() || '').split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2); }
  logout(): void { this.auth.logout(); this.router.navigate(['/login']); }
}
