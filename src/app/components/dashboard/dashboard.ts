import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ClientService } from '../../services/client';
import { AuthService } from '../../services/auth';
import { ProductService } from '../../services/product';
import { SidebarComponent } from '../sidebar/sidebar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent],
  templateUrl: './dashboard.html',
  styles: [
    // ... existing styles ...
    `
    .dashboard-container {
      padding: 30px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 24px;
      margin-bottom: 40px;
    }
    .stat-card {
      padding: 24px;
      text-align: center;
    }
    .stat-value {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--primary);
    }
    .stat-label {
      color: var(--text-muted);
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .client-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0 10px;
    }
    .client-table th {
      padding: 16px;
      text-align: left;
      color: var(--text-muted);
      font-weight: 500;
    }
    .client-table td {
      padding: 16px;
      background: rgba(255, 255, 255, 0.03);
    }
    .client-table tr td:first-child { border-radius: 12px 0 0 12px; }
    .client-table tr td:last-child { border-radius: 0 12px 12px 0; }
    `
  ]
})
export class DashboardComponent implements OnInit {
  clients: any[] = [];
  stats = {
    totalClients: 0,
    totalProducts: 0,
    activeSubscriptions: 0,
    revenue: '$0'
  };

  constructor(
    private clientService: ClientService,
    private productService: ProductService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadData();
  }

  loadData() {
    this.clientService.getClients().subscribe({
      next: (data) => {
        this.clients = data;
        this.stats.totalClients = data.length;
        this.stats.activeSubscriptions = Math.floor(data.length * 0.8);
        this.stats.revenue = `$${data.length * 150}`;
      }
    });

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.stats.totalProducts = data.pagination.totalItems;
      }
    });
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
