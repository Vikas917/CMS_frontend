
import { Component } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../services/cart';

interface SearchProduct {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    MatButtonModule,
    MatMenuModule,
    MatIconModule,
    MatDividerModule,
    RouterLink,
    FormsModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  showSearch = false;
  searchText = '';

  constructor(
    private router: Router,
    public cartService: CartService
  ) {}

  products: SearchProduct[] = [
    {
      id: 1,
      name: 'Classic Cappuccino',
      category: 'Coffee',
      description: 'Rich espresso topped with silky steamed milk foam.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300'
    },
    {
      id: 2,
      name: 'Cold Coffee',
      category: 'Coffee',
      description: 'Chilled creamy coffee blended to perfection.',
      price: 169,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300'
    },
    {
      id: 3,
      name: 'Margherita Pizza',
      category: 'Pizza',
      description: 'Classic pizza with mozzarella, basil and tomato.',
      price: 249,
      image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=300'
    },
    {
      id: 4,
      name: 'Farmhouse Pizza',
      category: 'Pizza',
      description: 'Loaded with fresh vegetables and melted cheese.',
      price: 329,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300'
    },
    {
      id: 5,
      name: 'Veg Biryani',
      category: 'Biryani',
      description: 'Aromatic basmati rice with fresh vegetables and spices.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300'
    },
    {
      id: 6,
      name: 'Creamy White Pasta',
      category: 'Pasta',
      description: 'Creamy white sauce pasta with herbs and cheese.',
      price: 219,
      image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=300'
    },
    {
      id: 7,
      name: 'Chocolate Brownie',
      category: 'Desserts',
      description: 'Warm chocolate brownie with a rich fudgy centre.',
      price: 129,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300'
    },
    {
      id: 8,
      name: 'Chocolate Milkshake',
      category: 'Beverages',
      description: 'Thick chocolate milkshake topped with chocolate.',
      price: 179,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300'
    }
  ];

  get filteredSuggestions(): SearchProduct[] {
    const query = this.searchText.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return this.products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  }

  toggleSearch(): void {
    this.showSearch = !this.showSearch;

    if (!this.showSearch) {
      this.searchText = '';
    }
  }

  searchProducts(): void {
    const query = this.searchText.trim();

    if (!query) {
      return;
    }

    this.router.navigate(['/our-menu'], {
      queryParams: { search: query }
    });

    this.showSearch = false;
    this.searchText = '';
  }

  selectProduct(product: SearchProduct): void {
    this.router.navigate(['/our-menu'], {
      queryParams: { search: product.name },
      fragment: `product-${product.id}`
    });

    this.showSearch = false;
    this.searchText = '';
  }

  get cartCount(): number {
    return this.cartService.getItemCount();
  }
}
