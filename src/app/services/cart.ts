import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private platformId = inject(PLATFORM_ID);

  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());

  cartItems$ = this.cartSubject.asObservable();

  private loadCart(): CartItem[] {
    if (isPlatformBrowser(this.platformId)) {
      try {
        return JSON.parse(localStorage.getItem('cafe_cart') || '[]');
      } catch {
        return [];
      }
    }
    return [];
  }

  private saveCart(items: CartItem[]): void {
    this.cartSubject.next(items);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('cafe_cart', JSON.stringify(items));
    }
  }

  addItem(item: Omit<CartItem, 'quantity'>): void {
    const items = this.cartSubject.value.map(item => ({ ...item }));
    const existing = items.find(product => product.id === item.id);

    if (existing) {
      existing.quantity++;
    } else {
      items.push({ ...item, quantity: 1 });
    }

    this.saveCart(items);
  }

  increaseQuantity(id: number): void {
    const items = this.cartSubject.value.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    this.saveCart(items);
  }

  decreaseQuantity(id: number): void {
    const items = this.cartSubject.value
      .map(item =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter(item => item.quantity > 0);

    this.saveCart(items);
  }

  removeItem(id: number): void {
    this.saveCart(this.cartSubject.value.filter(item => item.id !== id));
  }

  clearCart(): void {
    this.saveCart([]);
  }

  getTotal(): number {
    return this.cartSubject.value.reduce(
      (total, item) => total + item.price * item.quantity, 0
    );
  }

  getItemCount(): number {
    return this.cartSubject.value.reduce(
      (count, item) => count + item.quantity, 0
    );
  }
}