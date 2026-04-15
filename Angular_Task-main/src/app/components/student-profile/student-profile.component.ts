import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { AuthService } from '../../services/auth.service';
import { StudentProfile } from '../../models/student.model';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Loading -->
    <div class="loading-screen" *ngIf="!profile && !error">
      <p>Loading...</p>
    </div>

    <!-- Error -->
    <div class="error-screen" *ngIf="error">
      <div class="error-card">
        <h3>Error</h3>
        <p>{{ error }}</p>
        <button class="retry-btn" (click)="loadProfile()">Try Again</button>
      </div>
    </div>

    <!-- Profile Page -->
    <div class="profile-page" *ngIf="profile">

      <!-- Profile Header -->
      <div class="profile-header">
        <div class="profile-cover"></div>
        <div class="header-layout">
          <div class="identity-block">
            <div class="profile-avatar">{{ getInitials() }}</div>
            <div class="header-info">
              <p class="header-label">My Profile</p>
              <h1 class="header-name">{{ profile.fullName }}</h1>
              <div class="header-badges">
                <span class="hbadge dept-badge">{{ profile.departmentName }}</span>
                <span class="hbadge student-badge">Student</span>
              </div>
            </div>
          </div>
          <div class="header-quick">
            <div class="quick-item">
              <span>Age</span>
              <strong>{{ profile.age }}</strong>
            </div>
            <div class="quick-item">
              <span>Courses</span>
              <strong>{{ profile.courses?.length || 0 }}</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- Cards Grid -->
      <div class="cards-grid">

        <!-- Personal Info Card -->
        <div class="card info-card">
          <div class="card-title">Personal Information</div>
          <div class="info-list">
            <div class="info-row">
              <div class="info-body">
                <span class="info-lbl">Full Name</span>
                <span class="info-val">{{ profile.fullName }}</span>
              </div>
            </div>
            <div class="info-row">
              <div class="info-body">
                <span class="info-lbl">Email Address</span>
                <span class="info-val">{{ profile.email }}</span>
              </div>
            </div>
            <div class="info-row">
              <div class="info-body">
                <span class="info-lbl">Age</span>
                <span class="info-val">{{ profile.age }} years old</span>
              </div>
            </div>
            <div class="info-row">
              <div class="info-body">
                <span class="info-lbl">Address</span>
                <span class="info-val">{{ profile.address || '—' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Department Card -->
        <div class="card dept-card">
          <div class="card-title">Department</div>
          <div class="dept-body">
            <div class="dept-details">
              <h2 class="dept-name">{{ profile.departmentName }}</h2>
              <p class="dept-desc" *ngIf="profile.departmentDescription">{{ profile.departmentDescription }}</p>
              <div class="dept-chips">
                <span class="chip location-chip" *ngIf="profile.departmentLocation">
                  Location: {{ profile.departmentLocation }}
                </span>
                <span class="chip courses-chip">
                  Courses: {{ profile.courses?.length || 0 }}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .loading-screen { padding: 40px; text-align: center; color: #1f2937; }
    .error-screen { padding: 40px; text-align: center; }
    .error-card { border: 1px solid #ef4444; padding: 20px; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); color: #991b1b; max-width: 400px; margin: 0 auto; border-radius: 10px; box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15); }
    .retry-btn { padding: 10px 18px; border: 1px solid #ef4444; background: white; color: #ef4444; cursor: pointer; font-weight: 700; border-radius: 8px; transition: all 0.2s ease; }
    .retry-btn:hover { background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); }

    .profile-page { max-width: 900px; margin: 0 auto; }

    .profile-header { overflow: hidden; background: white; border-radius: 16px; border: 1px solid rgba(124, 58, 237, 0.15); margin-bottom: 24px; box-shadow: 0 10px 26px rgba(124, 58, 237, 0.12); }
    .profile-cover { height: 92px; background: linear-gradient(120deg, #7c3aed 0%, #a855f7 55%, #d8b4fe 100%); }
    .header-layout { padding: 0 24px 24px; display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; }
    .identity-block { display: flex; align-items: flex-end; gap: 16px; margin-top: -36px; }
    .profile-avatar { width: 74px; height: 74px; border-radius: 18px; border: 3px solid #ffffff; box-shadow: 0 8px 20px rgba(124, 58, 237, 0.28); background: linear-gradient(135deg, #6d28d9 0%, #a855f7 100%); color: white; font-size: 24px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
    .header-label { font-size: 14px; font-weight: 700; text-transform: uppercase; color: #7c3aed; margin: 0 0 8px 0; letter-spacing: 1px; }
    .header-name { font-size: 30px; font-weight: 900; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0 0 12px 0; }
    
    .header-badges { display: flex; gap: 8px; }
    .hbadge { padding: 6px 14px; border-radius: 8px; font-size: 13px; font-weight: 700; background: linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(168, 85, 247, 0.04) 100%); border: 1px solid rgba(124, 58, 237, 0.15); color: #7c3aed; text-transform: uppercase; }

    .header-quick { display: flex; gap: 10px; }
    .quick-item { min-width: 112px; background: linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(168, 85, 247, 0.05) 100%); border: 1px solid rgba(124, 58, 237, 0.14); border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; }
    .quick-item span { font-size: 11px; text-transform: uppercase; letter-spacing: 0.8px; color: #7c3aed; font-weight: 700; }
    .quick-item strong { font-size: 20px; color: #1f2937; line-height: 1.1; }

    .cards-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
    .card { background: white; border-radius: 14px; border: 1px solid rgba(124, 58, 237, 0.1); padding: 24px; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.08); transition: all 0.3s ease; }
    .card:hover { box-shadow: 0 8px 20px rgba(124, 58, 237, 0.12); border-color: rgba(124, 58, 237, 0.2); }

    .card-title { font-size: 14px; font-weight: 800; color: #7c3aed; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; border-bottom: 2px solid #e9d5ff; padding-bottom: 12px; }
    
    .info-list { display: flex; flex-direction: column; gap: 16px; }
    .info-row { display: flex; align-items: center; border-bottom: 1px dashed rgba(124, 58, 237, 0.1); padding-bottom: 12px; }
    .info-row:last-child { border-bottom: none; padding-bottom: 0; }
    .info-body { display: flex; flex-direction: column; gap: 4px; }
    .info-lbl { font-size: 12px; font-weight: 700; text-transform: uppercase; color: #7c3aed; }
    .info-val { font-size: 15px; font-weight: 700; color: #1f2937; }

    .dept-name { font-size: 20px; font-weight: 900; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0 0 8px 0; }
    .dept-desc { font-size: 14px; color: #6b7280; margin: 0 0 16px 0; line-height: 1.5; }
    
    .dept-chips { display: flex; flex-direction: column; gap: 8px; }
    .chip { font-size: 13px; color: #7c3aed; font-weight: 600; }

    @media (max-width: 768px) {
      .header-layout { padding: 0 16px 18px; align-items: stretch; flex-direction: column; }
      .identity-block { width: 100%; }
      .profile-avatar { width: 64px; height: 64px; font-size: 20px; }
      .header-name { font-size: 24px; }
      .header-quick { width: 100%; }
      .quick-item { flex: 1; }
    }
  `]
})
export class StudentProfileComponent implements OnInit {
  profile: StudentProfile | null = null;
  error = '';

  constructor(
    private studentService: StudentService,
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (this.auth.isAdmin()) { this.router.navigate(['/dashboard']); return; }
    this.loadProfile();
  }

  loadProfile(): void {
    this.error = '';
    this.cdr.detectChanges();
    this.studentService.getMyProfile().subscribe({
      next: (data) => { this.profile = data; this.cdr.detectChanges(); },
      error: (err) => { this.error = err.error?.message || 'Failed to load your profile. Please try again.'; this.cdr.detectChanges(); }
    });
  }

  getInitials(): string {
    return (this.profile?.fullName || '').split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }
}
