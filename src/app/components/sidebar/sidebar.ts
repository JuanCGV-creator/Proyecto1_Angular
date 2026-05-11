import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styles: [
    `
    .sidebar {
      width: 260px;
      height: 100vh;
      position: fixed;
      left: 0;
      top: 0;
      padding: 30px 20px;
      display: flex;
      flex-direction: column;
      z-index: 1000;
    }
    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 50px;
      background: linear-gradient(to right, #fff, var(--primary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      padding-left: 10px;
    }
    .nav-links {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .nav-item {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      border-radius: 12px;
      color: var(--text-muted);
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s;
    }
    .nav-item:hover, .nav-item.active {
      background: rgba(255, 255, 255, 0.05);
      color: white;
    }
    .nav-item.active {
      color: var(--primary);
      background: rgba(99, 102, 241, 0.1);
    }
    .logout-btn {
      margin-top: auto;
      display: flex;
      align-items: center;
      padding: 12px 16px;
      color: var(--error);
      cursor: pointer;
      border-radius: 12px;
      transition: all 0.3s;
    }
    .logout-btn:hover {
      background: rgba(239, 68, 68, 0.1);
    }
    `
  ]
})
export class SidebarComponent {
  constructor(private authService: AuthService, private router: Router) {}

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
