
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { environment } from '../../../environments/environment';

interface Customer {
  id: number;
  name: string;
  email: string;
  contactNumber: string;
  status: string;
}

@Component({
  selector: 'app-customer-approvals',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MatIconModule
  ],
  templateUrl: './customer-approvals.html',
  styleUrl: './customer-approvals.scss'
})
export class CustomerApprovals implements OnInit {

  private readonly apiUrl = environment.apiUrl;

  customers: Customer[] = [];

  loading = true;
  updatingId: number | null = null;
  errorMessage = '';
  successMessage = '';

  searchText = '';
  selectedFilter = 'all';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  get pendingCount(): number {
    return this.customers.filter(
      customer => customer.status?.toLowerCase() !== 'true'
    ).length;
  }

  get approvedCount(): number {
    return this.customers.filter(
      customer => customer.status?.toLowerCase() === 'true'
    ).length;
  }

  get filteredCustomers(): Customer[] {

    return this.customers.filter(customer => {

      const search = this.searchText.toLowerCase().trim();

      const matchesSearch =
        customer.name?.toLowerCase().includes(search) ||
        customer.email?.toLowerCase().includes(search) ||
        customer.contactNumber?.includes(search);

      const approved = customer.status?.toLowerCase() === 'true';

      const matchesFilter =
        this.selectedFilter === 'all' ||
        (this.selectedFilter === 'pending' && !approved) ||
        (this.selectedFilter === 'approved' && approved);

      return matchesSearch && matchesFilter;
    });
  }

  loadCustomers(): void {

    const token = localStorage.getItem('adminToken');

    if (!token) {
      this.router.navigate(['/admin-login']);
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.errorMessage = '';

    this.http.get<Customer[]>(
      `${this.apiUrl}/user/get`,
      { headers }
    ).subscribe({

      next: (response) => {
        this.customers = response || [];
        this.loading = false;
      },

      error: (error) => {
        this.loading = false;

        if (error.status === 401 || error.status === 403) {
          localStorage.removeItem('adminToken');
          this.router.navigate(['/admin-login']);
          return;
        }

        this.errorMessage =
          'Unable to load customer registrations. Please try again.';
      }
    });
  }

  updateCustomerStatus(customer: Customer, status: string): void {

    if (this.updatingId !== null) {
      return;
    }

    const action = status === 'true' ? 'approve' : 'deactivate';

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${customer.name}?`
    );

    if (!confirmed) {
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

    const requestData = {
      id: String(customer.id),
      status: status
    };

    this.updatingId = customer.id;
    this.errorMessage = '';
    this.successMessage = '';

    this.http.post(
      `${this.apiUrl}/user/update`,
      requestData,
      {
        headers,
        responseType: 'text'
      }
    ).subscribe({

      next: () => {

        customer.status = status;

        this.successMessage =
          status === 'true'
            ? `${customer.name} has been approved successfully.`
            : `${customer.name} has been deactivated successfully.`;

        this.updatingId = null;
      },

      error: (error) => {

        this.updatingId = null;

        if (error.status === 401 || error.status === 403) {
          localStorage.removeItem('adminToken');
          this.router.navigate(['/admin-login']);
          return;
        }

        this.errorMessage =
          typeof error.error === 'string'
            ? error.error
            : error.error?.message ||
              'Unable to update customer status. Please try again.';
      }
    });
  }

  logout(): void {
    localStorage.removeItem('adminToken');
    this.router.navigate(['/admin-login']);
  }
}
