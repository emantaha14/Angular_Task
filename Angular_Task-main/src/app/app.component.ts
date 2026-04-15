import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `<app-navbar></app-navbar><main class="main-content"><router-outlet></router-outlet></main>`,
  styles: [`.main-content { min-height: calc(100vh - 70px); padding: 32px; background: linear-gradient(135deg, #faf8ff 0%, #f5f3ff 100%); } @media (max-width: 768px) { .main-content { padding: 20px; } }`]
})
export class AppComponent {}
