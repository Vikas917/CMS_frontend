
import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { environment } from '../../../environments/environment';

interface DashboardDetails {
  category: number;
  product: number;
  bill: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  private readonly platformId = inject(PLATFORM_ID);
  private readonly apiUrl = environment.apiUrl;

  loading = true;
  errorMessage = '';

  stats = [
    {
      title: 'Total Bills',
      value: 0,
      icon: 'receipt_long',
      change: 'Live data',
      description: 'Total bills generated',
      class: 'orders'
    },
    {
      title: 'Total Products',
      value: 0,
      icon: 'restaurant_menu',
      change: 'Live data',
      description: 'Products in your menu',
      class: 'products'
    },
    {
      title: 'Total Categories',
      value: 0,
      icon: 'category',
      change: 'Live data',
      description: 'Available menu categories',
      class: 'revenue'
    }
  ];

  recentOrders: any[] = [];
  salesData: any[] = [];
  topProducts: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.loadDashboardDetails();
  }

  loadDashboardDetails(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('adminToken');

    if (!token) {
      this.router.navigate(['/admin-login']);
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.http.get<DashboardDetails>(
      `${this.apiUrl}/dashboard/details`,
      { headers }
    ).subscribe({
      next: (response) => {
        this.stats[0].value = response.bill;
        this.stats[1].value = response.product;
        this.stats[2].value = response.category;

        this.loading = false;
      },
      error: (error) => {
        this.loading = false;

        if (error.status === 401 || error.status === 403) {
          localStorage.removeItem('adminToken');
          this.router.navigate(['/admin-login']);
          return;
        }

        this.errorMessage = 'Unable to load dashboard data.';
      }
    });
  }

  logout(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    localStorage.removeItem('adminToken');
    this.router.navigate(['/admin-login']);
  }
}
