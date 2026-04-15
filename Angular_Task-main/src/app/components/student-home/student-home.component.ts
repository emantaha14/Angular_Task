import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { AuthService } from '../../services/auth.service';
import { StudentProfile } from '../../models/student.model';

@Component({
  selector: 'app-student-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Loading -->
    <div class="loading-screen" *ngIf="!profile && !error">
      <p>Loading...</p>
    </div>

    <!-- Error -->
    <div class="error-screen" *ngIf="error">
      <div class="error-box">
        <h3>Error</h3>
        <p>{{ error }}</p>
        <button class="btn-retry" (click)="load()">Retry</button>
      </div>
    </div>

    <!-- Home Page -->
    <div class="home" *ngIf="profile">

      <div class="hero">
        <div class="hero-inner">
          <div class="hero-text">
            <span>{{ greeting }}</span>
            <h1>{{ profile.fullName }}</h1>
            <p>Welcome back to your ITI Portal.</p>
            <div class="hero-chips">
              <div class="chip">Department: {{ profile.departmentName }}</div>
              <div class="chip">Courses: {{ profile.courses?.length || 0 }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="stats-row">
        <div class="stat-tile">
          <div class="stat-text">
            <span class="stat-num">{{ profile.courses?.length || 0 }}</span>
            <span class="stat-lbl">Total Courses</span>
          </div>
        </div>
        <div class="stat-tile">
          <div class="stat-text">
            <span class="stat-num dept-num">{{ profile.departmentName }}</span>
            <span class="stat-lbl">Department</span>
          </div>
        </div>
        <div class="stat-tile">
          <div class="stat-text">
            <span class="stat-num">{{ totalHours }}</span>
            <span class="stat-lbl">Total Hours</span>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h2>Your Department</h2>
        </div>
        <div class="dept-banner">
          <div class="dept-banner-left">
            <div>
              <h3 class="dept-banner-name">{{ profile.departmentName }}</h3>
              <p class="dept-banner-desc">{{ profile.departmentDescription || 'No description' }}</p>
              <p class="dept-location" *ngIf="profile.departmentLocation">Location: {{ profile.departmentLocation }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h2>Department Courses</h2>
          <span class="courses-count-badge">{{ profile.courses?.length || 0 }} courses</span>
        </div>

        <div class="courses-grid" *ngIf="profile.courses?.length">
          <div class="course-card" *ngFor="let c of profile.courses; let i = index">
            <div class="course-card-top">
              <div class="course-num">#{{ i + 1 }}</div>
            </div>
            <h4 class="course-card-name">{{ c.name }}</h4>
            <div class="course-card-dur">{{ c.duration }} hours</div>
          </div>
        </div>

        <div class="no-courses" *ngIf="!profile.courses?.length">
          <p>No courses in your department yet.</p>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .loading-screen { padding: 40px; text-align: center; color: #1f2937; }
    .error-screen { padding: 40px; text-align: center; }
    .error-box { max-width: 400px; margin: 0 auto; border: 1px solid #ef4444; padding: 20px; border-radius: 10px; background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); color: #991b1b; }
    .btn-retry { padding: 10px 18px; border: 1px solid #ef4444; background: white; color: #ef4444; cursor: pointer; border-radius: 8px; font-weight: 700; transition: all 0.2s ease; }
    .btn-retry:hover { background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); }
    
    .home { max-width: 1060px; margin: 0 auto; }

    .hero { border: 1px solid rgba(124, 58, 237, 0.1); border-radius: 12px; margin-bottom: 24px; padding: 40px; background: linear-gradient(135deg, rgba(124, 58, 237, 0.03) 0%, rgba(168, 85, 247, 0.02) 100%); box-shadow: 0 4px 12px rgba(124, 58, 237, 0.08); }
    .hero-inner { display: flex; align-items: center; justify-content: space-between; }
    .hero-text span { font-size: 14px; color: #7c3aed; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
    .hero-text h1 { font-size: 36px; font-weight: 900; margin: 8px 0; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .hero-text p { font-size: 16px; color: #6b7280; margin-bottom: 20px; }
    
    .hero-chips { display: flex; gap: 8px; }
    .chip { padding: 8px 14px; border-radius: 6px; font-size: 13px; font-weight: 700; background: linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(168, 85, 247, 0.04) 100%); border: 1px solid rgba(124, 58, 237, 0.15); color: #7c3aed; }

    .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 24px; }
    .stat-tile { padding: 24px; background: white; border-radius: 12px; border: 1px solid rgba(124, 58, 237, 0.1); box-shadow: 0 4px 12px rgba(124, 58, 237, 0.08); transition: all 0.3s ease; }
    .stat-tile:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124, 58, 237, 0.12); }
    .stat-text { display: flex; flex-direction: column; gap: 4px; }
    .stat-num { font-size: 28px; font-weight: 900; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .dept-num { font-size: 16px; }
    .stat-lbl { font-size: 13px; color: #7c3aed; font-weight: 700; text-transform: uppercase; }

    .section { background: white; border-radius: 12px; border: 1px solid rgba(124, 58, 237, 0.1); padding: 24px; margin-bottom: 20px; }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 2px solid #e9d5ff; padding-bottom: 12px; }
    .section-header h2 { font-size: 18px; font-weight: 800; color: #1f2937; margin: 0; }
    
    .dept-banner-name { font-size: 22px; font-weight: 800; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0 0 8px 0; }
    .dept-banner-desc { font-size: 14px; color: #6b7280; margin: 0 0 8px 0; }
    .dept-location { font-size: 14px; color: #7c3aed; margin: 0; font-weight: 600; }

    .courses-count-badge { font-size: 13px; font-weight: 700; color: #7c3aed; background: linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(168, 85, 247, 0.04) 100%); border: 1px solid rgba(124, 58, 237, 0.15); padding: 6px 12px; border-radius: 6px; }
    .courses-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
    .course-card { background: white; border-radius: 10px; border: 1px solid rgba(124, 58, 237, 0.1); padding: 20px; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.08); transition: all 0.3s ease; }
    .course-card:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124, 58, 237, 0.12); border-color: rgba(124, 58, 237, 0.2); }
    .course-num { font-size: 14px; font-weight: 700; color: #7c3aed; margin-bottom: 8px; }
    .course-card-name { font-size: 16px; font-weight: 800; color: #1f2937; margin: 0 0 12px 0; }
    .course-card-dur { font-size: 13px; color: #7c3aed; font-weight: 600; }
    
    .no-courses { padding: 40px; text-align: center; color: #6b7280; border: 2px dashed #e9d5ff; border-radius: 10px; }

    @media (max-width: 768px) {
      .stats-row { grid-template-columns: 1fr; }
    }
  `]
})
export class StudentHomeComponent implements OnInit {
  profile: StudentProfile | null = null;
  error = '';
  greeting = '';

  constructor(
    private studentService: StudentService,
    private auth: AuthService,
    private cdr: ChangeDetectorRef
  ) {
    const hr = new Date().getHours();
    this.greeting = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  }

  ngOnInit(): void {
    if (!this.auth.isAdmin()) {
      this.load();
    }
  }

  load(): void {
    this.error = '';
    this.cdr.detectChanges();
    this.studentService.getMyProfile().subscribe({
      next: data => {
        this.profile = data;
        this.cdr.detectChanges();
      },
      error: err => {
        this.error = err.error?.message || 'Failed to load data';
        this.cdr.detectChanges();
      }
    });
  }

  get totalHours(): number {
    if (!this.profile?.courses) return 0;
    return this.profile.courses.reduce((a, b) => a + (b.duration || 0), 0);
  }
}
 