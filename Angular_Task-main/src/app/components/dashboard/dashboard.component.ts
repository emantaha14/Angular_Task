import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { StudentService } from '../../services/student.service';
import { DepartmentService } from '../../services/department.service';
import { CourseService } from '../../services/course.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dash">
      <div class="welcome">
        <h1>Welcome, {{ userName }}</h1>
      </div>
      
      <div class="stats">
        <div class="stat-card">
          <div class="stat-num">{{ sCount }}</div>
          <div class="stat-lbl">Total Students</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">{{ dCount }}</div>
          <div class="stat-lbl">Departments</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">{{ cCount }}</div>
          <div class="stat-lbl">Courses</div>
        </div>
      </div>

      <div class="recent-section" *ngIf="recentStudents.length">
        <h2>Recent Registrations</h2>
        <div class="recent-list">
          <div class="recent-item" *ngFor="let s of recentStudents">
            <div class="ri-info">
              <span class="ri-name">{{ s.fullName }}</span>
              <span class="ri-dept">{{ s.departmentName }}</span>
            </div>
            <span class="ri-email">{{ s.email }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dash { max-width: 1000px; margin: 0 auto; }
    .welcome { margin-bottom: 40px; }
    .welcome h1 { font-size: 32px; font-weight: 800; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 40px; }
    .stat-card {
      display: flex; flex-direction: column; padding: 28px; border-radius: 12px;
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.06) 0%, rgba(168, 85, 247, 0.04) 100%);
      border: 1px solid rgba(124, 58, 237, 0.15);
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.08);
      transition: all 0.3s ease;
    }
    .stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124, 58, 237, 0.12); }
    .stat-num { font-size: 36px; font-weight: 800; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 4px; }
    .stat-lbl { font-size: 12px; color: #7c3aed; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
    
    .recent-section h2 { font-size: 18px; font-weight: 700; color: #1f2937; margin: 0 0 20px 0; border-bottom: 2px solid #e9d5ff; padding-bottom: 12px; }
    .recent-list { display: flex; flex-direction: column; gap: 12px; }
    .recent-item {
      display: flex; align-items: center; justify-content: space-between; padding: 18px 20px;
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.03) 0%, rgba(168, 85, 247, 0.02) 100%);
      border-radius: 10px; border: 1px solid rgba(124, 58, 237, 0.12);
      transition: all 0.2s ease;
    }
    .recent-item:hover { border-color: rgba(124, 58, 237, 0.2); background: linear-gradient(135deg, rgba(124, 58, 237, 0.06) 0%, rgba(168, 85, 247, 0.04) 100%); }
    .ri-info { display: flex; flex-direction: column; gap: 4px; }
    .ri-name { font-size: 14px; font-weight: 700; color: #1f2937; }
    .ri-dept { font-size: 12px; color: #7c3aed; font-weight: 600; }
    .ri-email { font-size: 13px; color: #6b7280; }
    @media (max-width: 768px) { .stats { grid-template-columns: 1fr; } .recent-item { flex-direction: column; align-items: flex-start; gap: 10px; } }
  `]
})
export class DashboardComponent implements OnInit {
  userName = ''; sCount = 0; dCount = 0; cCount = 0;
  recentStudents: Student[] = [];
  constructor(private auth: AuthService, private ss: StudentService, private ds: DepartmentService, private cs: CourseService, private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
    this.userName = this.auth.getStoredName() || 'Admin';
    this.ss.getAll().subscribe({
      next: d => {
        const list = Array.isArray(d) ? d : (d as any).data ?? [];
        this.sCount = list.length;
        this.recentStudents = list.slice(-5).reverse();
        this.cdr.detectChanges();
      },
      error: err => { console.error('Failed to load students', err); }
    });
    this.ds.getAll().subscribe({
      next: d => {
        this.dCount = d.total ?? (d as any).data?.length ?? 0;
        this.cdr.detectChanges();
      },
      error: err => { console.error('Failed to load departments', err); }
    });
    this.cs.getAll().subscribe({
      next: d => {
        const list = Array.isArray(d) ? d : (d as any).data ?? [];
        this.cCount = list.length;
        this.cdr.detectChanges();
      },
      error: err => { console.error('Failed to load courses', err); }
    });
  }
}
