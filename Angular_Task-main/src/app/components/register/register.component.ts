import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <h2>Create account</h2>
        <p class="subtitle">Register as a new student</p>

        <div class="alert error" *ngIf="formError">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          {{ formError }}
        </div>
        <div class="alert success" *ngIf="success">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          {{ success }}
        </div>

        <div class="dept-warn" *ngIf="deptError">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span>Departments couldn't be loaded — the backend may require authentication.</span>
          <button type="button" class="retry-btn" (click)="loadDepartments()">Retry</button>
        </div>

        <form (ngSubmit)="onRegister()">
          <div class="row2">
            <div class="field">
              <label>First Name</label>
              <input type="text" [(ngModel)]="form.fullName" name="fullName" placeholder="Ahmed Hassan" required>
            </div>
            <div class="field">
              <label>Age</label>
              <input type="number" [(ngModel)]="form.age" name="age" placeholder="20" required>
            </div>
          </div>
          <div class="field">
            <label>Email</label>
            <input type="email" [(ngModel)]="form.email" name="email" placeholder="ahmed@example.com" required>
          </div>
          <div class="field">
            <label>Password</label>
            <input type="password" [(ngModel)]="form.password" name="password" placeholder="Min 8 chars, uppercase, number" required>
          </div>
          <div class="row2">
            <div class="field">
              <label>Department</label>
              <select [(ngModel)]="form.departmentId" name="dept" [class.loading-select]="deptLoading">
                <option [ngValue]="0" disabled>{{ deptLoading ? 'Loading...' : 'Select department' }}</option>
                <option *ngFor="let d of departments" [ngValue]="d.id">{{ d.name }}</option>
              </select>
            </div>
            <div class="field">
              <label>Address</label>
              <input type="text" [(ngModel)]="form.address" name="address" placeholder="Cairo, Egypt" required>
            </div>
          </div>
          <button type="submit" class="btn-primary" [disabled]="loading">
            {{ loading ? 'Creating account...' : 'Create account' }}
          </button>
        </form>
        <p class="footer-text">Already have an account? <a routerLink="/login">Sign in</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page { display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: -32px -32px; padding: 20px; background: linear-gradient(135deg, #faf8ff 0%, #f5f3ff 100%); }
    .auth-card { width: 100%; max-width: 420px; padding: 40px; background: white; border: 1px solid rgba(124, 58, 237, 0.1); border-radius: 16px; box-shadow: 0 12px 32px rgba(124, 58, 237, 0.15); }
    h2 { font-size: 28px; font-weight: 800; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 0 0 4px 0; }
    .subtitle { color: #6b7280; font-size: 14px; margin: 0 0 24px 0; }
    .alert { display: flex; align-items: center; gap: 8px; padding: 12px 14px; border-radius: 8px; font-size: 13px; margin-bottom: 14px; border: 1px solid; }
    .alert.error { background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%); color: #991b1b; border-color: #fca5a5; }
    .alert.success { background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%); color: #166534; border-color: #86efac; }
    .dept-warn { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 8px; background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border: 1px solid #fde68a; color: #92400e; font-size: 12px; margin-bottom: 14px; }
    .retry-btn { margin-left: auto; padding: 4px 10px; border-radius: 4px; border: 1px solid #f59e0b; background: white; color: #92400e; font-size: 11px; font-weight: 700; cursor: pointer; }
    form { display: flex; flex-direction: column; gap: 16px; margin-bottom: 20px; }
    .field label { display: block; font-size: 13px; font-weight: 700; color: #374151; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
    .field input, .field select { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #e9d5ff; background: white; font-size: 14px; color: #1f2937; transition: all 0.3s ease; }
    .field input:focus, .field select:focus { outline: none; border-color: #7c3aed; box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1); }
    .field input::placeholder { color: #d1d5db; }
    .loading-select { color: #9ca3af; }
    .row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .btn-primary { width: 100%; padding: 10px 16px; border-radius: 8px; border: none; background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); color: white; font-size: 14px; font-weight: 700; cursor: pointer; margin-top: 8px; box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3); transition: all 0.3s ease; }
    .btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(124, 58, 237, 0.4); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .footer-text { text-align: center; margin: 0; font-size: 13px; color: #6b7280; }
    .footer-text a { color: #7c3aed; text-decoration: none; font-weight: 700; border-bottom: 2px solid #7c3aed; }
    @media (max-width: 550px) { .auth-card { padding: 30px 20px; } .row2 { grid-template-columns: 1fr; } }
  `]
})
export class RegisterComponent implements OnInit {
  form: any = { fullName: '', email: '', password: '', departmentId: 0, address: '', age: 20 };
  departments: Department[] = [];
  formError = ''; success = ''; loading = false;
  deptError = false; deptLoading = true;

  constructor(private auth: AuthService, private deptService: DepartmentService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void { this.loadDepartments(); }

  loadDepartments(): void {
    this.deptError = false;
    this.deptLoading = true;
    this.cdr.detectChanges();
    this.deptService.getAll().subscribe({
      next: res => {
        this.departments = res.data;
        this.deptLoading = false;
        this.deptError = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.deptLoading = false;
        this.deptError = true;
        this.cdr.detectChanges();
      }
    });
  }

  onRegister(): void {
    this.formError = ''; this.success = ''; this.loading = true;
    this.cdr.detectChanges();
    this.auth.register(this.form).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Account created! Redirecting to login...';
        this.cdr.detectChanges();
        setTimeout(() => { this.router.navigate(['/login']); }, 1500);
      },
      error: (err) => {
        this.loading = false;
        this.formError = err.error?.errors
          ? (Array.isArray(err.error.errors) ? err.error.errors.join(', ') : JSON.stringify(err.error.errors))
          : err.error?.message || 'Registration failed. Please check your details.';
        this.cdr.detectChanges();
      }
    });
  }
}
