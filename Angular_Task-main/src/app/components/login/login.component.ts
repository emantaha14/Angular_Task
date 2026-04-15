import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-page">
      <div class="login-container">
        <div class="login-card">
          <div class="login-header">
            <div class="logo-circle">◆</div>
            <h2>Welcome Back</h2>
            <p class="subtitle">Login to your account</p>
          </div>

          <div class="alert error" *ngIf="error">
            <span class="alert-icon">⚠</span>
            {{ error }}
          </div>

          <form (ngSubmit)="onLogin()" class="login-form">
            <div class="input-group">
              <label>Email Address</label>
              <input 
                type="email"
                [(ngModel)]="email"
                name="email"
                placeholder="you@example.com"
                required
              >
            </div>

            <div class="input-group">
              <label>Password</label>
              <div class="password-input">
                <input 
                  [type]="showPw ? 'text' : 'password'"
                  [(ngModel)]="password"
                  name="password"
                  placeholder="Enter your password"
                  required
                >
                <button type="button" class="toggle-pw" (click)="showPw=!showPw" title="Toggle password visibility">
                  {{ showPw ? '✕' : '◉' }}
                </button>
              </div>
            </div>

            <button type="submit" class="btn-login" [disabled]="loading">
              {{ loading ? 'Logging in...' : 'Login' }}
            </button>
          </form>

          <div class="signup-section">
            <p>Don't have an account? <a routerLink="/register" class="signup-link">Sign up here</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #faf8ff 0%, #f5f3ff 100%);
      padding: 20px;
    }

    .login-container {
      width: 100%;
      max-width: 420px;
    }

    .login-card {
      background: white;
      padding: 40px;
      border-radius: 16px;
      box-shadow: 0 12px 32px rgba(124, 58, 237, 0.15);
      border: 1px solid rgba(124, 58, 237, 0.1);
    }

    .login-header {
      text-align: center;
      margin-bottom: 32px;
    }

    .logo-circle {
      width: 56px;
      height: 56px;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 24px;
      margin: 0 auto 20px;
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
    }

    .login-header h2 {
      font-size: 28px;
      font-weight: 800;
      color: #1f2937;
      margin: 0 0 8px 0;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      color: #6b7280;
      font-size: 14px;
      margin: 0;
      font-weight: 500;
    }

    .alert {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      margin-bottom: 20px;
      border-radius: 10px;
      font-size: 13px;
      border: 1px solid;
    }

    .alert.error {
      background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
      color: #991b1b;
      border-color: #fca5a5;
    }

    .alert-icon {
      font-size: 16px;
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 18px;
      margin-bottom: 24px;
    }

    .input-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .input-group label {
      font-size: 13px;
      font-weight: 600;
      color: #374151;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .input-group input {
      height: 42px;
      padding: 0 14px;
      border-radius: 8px;
      border: 1px solid #e9d5ff;
      background: white;
      font-size: 14px;
      color: #1f2937;
      transition: all 0.3s ease;
    }

    .input-group input:focus {
      outline: none;
      border-color: #7c3aed;
      box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
    }

    .input-group input::placeholder {
      color: #d1d5db;
    }

    .password-input {
      position: relative;
      display: flex;
      align-items: center;
    }

    .password-input input {
      width: 100%;
      padding-right: 40px;
    }

    .toggle-pw {
      position: absolute;
      right: 12px;
      background: none;
      border: none;
      cursor: pointer;
      color: #7c3aed;
      font-size: 16px;
      padding: 0;
      opacity: 0.7;
      transition: opacity 0.2s ease;
    }

    .toggle-pw:hover {
      opacity: 1;
    }

    .btn-login {
      height: 42px;
      border: none;
      border-radius: 8px;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      color: white;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
    }

    .btn-login:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(124, 58, 237, 0.4);
    }

    .btn-login:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .signup-section {
      text-align: center;
    }

    .signup-section p {
      font-size: 13px;
      color: #6b7280;
      margin: 0;
    }

    .signup-link {
      color: #7c3aed;
      text-decoration: none;
      font-weight: 700;
      border-bottom: 2px solid #7c3aed;
      transition: all 0.2s ease;
    }

    .signup-link:hover {
      color: #6d28d9;
      border-bottom-color: #6d28d9;
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;
  showPw = false;

  constructor(private auth: AuthService, private router: Router) {
    if (auth.isAuthenticated()) {
      router.navigate([auth.isAdmin() ? '/dashboard' : '/student-home']);
    }
  }

  onLogin(): void {
    this.error = '';
    this.loading = true;

    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.loading = false;
        this.router.navigate([
          res.role === 'Admin' ? '/dashboard' : '/student-home'
        ]);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Invalid email or password';
      }
    });
  }
}