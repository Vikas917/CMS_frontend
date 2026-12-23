
import { Component, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../services/cart';
import { ActivatedRoute, Router } from '@angular/router';

interface MenuItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
}

@Component({
  selector: 'app-our-menu',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './our-menu.html',
  styleUrl: './our-menu.scss'
})
export class OurMenu {

  private platformId = inject(PLATFORM_ID);

  constructor(
    private cartService: CartService,
    private route: ActivatedRoute,
    private router: Router
  ) {

    // Read search query from URL
    this.route.queryParamMap.subscribe(params => {
      this.searchQuery = params.get('search') || '';
    });

    // Scroll to selected product
    this.route.fragment.subscribe(fragment => {
      if (fragment && isPlatformBrowser(this.platformId)) {
        setTimeout(() => {
          document.getElementById(fragment)?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }, 300);
      }
    });
  }

  categories = [
    'All',
    'Coffee',
    'Pizza',
    'Biryani',
    'Pasta',
    'Desserts',
    'Beverages'
  ];

  selectedCategory = 'All';

  searchQuery = '';

  menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Classic Cappuccino',
      category: 'Coffee',
      description: 'Rich espresso topped with silky steamed milk foam.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=700',
      tag: 'Bestseller'
    },
    {
      id: 2,
      name: 'Cold Coffee',
      category: 'Coffee',
      description: 'Chilled creamy coffee blended to perfection.',
      price: 169,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700'
    },
    {
      id: 3,
      name: 'Margherita Pizza',
      category: 'Pizza',
      description: 'Classic pizza with mozzarella, basil and tomato.',
      price: 249,
      image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700',
      tag: 'Popular'
    },
    {
      id: 4,
      name: 'Farmhouse Pizza',
      category: 'Pizza',
      description: 'Loaded with fresh vegetables and melted cheese.',
      price: 329,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700'
    },
    {
      id: 5,
      name: 'Veg Biryani',
      category: 'Biryani',
      description: 'Aromatic basmati rice with fresh vegetables and spices.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700'
    },
    {
      id: 6,
      name: 'Creamy White Pasta',
      category: 'Pasta',
      description: 'Creamy white sauce pasta with herbs and cheese.',
      price: 219,
      image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700'
    },
    {
      id: 7,
      name: 'Chocolate Brownie',
      category: 'Desserts',
      description: 'Warm chocolate brownie with a rich fudgy centre.',
      price: 129,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700',
      tag: 'Must Try'
    },
    {
      id: 8,
      name: 'Chocolate Milkshake',
      category: 'Beverages',
      description: 'Thick chocolate milkshake topped with chocolate.',
      price: 179,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700'
    }
  ];

  // Filter products by category and search query
  get filteredItems(): MenuItem[] {

    return this.menuItems.filter(item => {

      const matchesCategory =
        this.selectedCategory === 'All' ||
        item.category === this.selectedCategory;

      const query = this.searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }

  // Select category
  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  // Add product to cart
  addToCart(item: MenuItem): void {
    this.cartService.addItem(item);
    alert(`${item.name} added to cart!`);
  }

  // Clear search and reset category
  clearSearch(): void {

    this.searchQuery = '';
    this.selectedCategory = 'All';

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { search: null },
      queryParamsHandling: 'merge',
      fragment: undefined
    });
  }
}
