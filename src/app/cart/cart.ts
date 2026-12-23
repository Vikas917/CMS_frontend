
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart {

  constructor(public cartService: CartService) { }

  get cartItems$() {
    return this.cartService.cartItems$;
  }

  increase(id: number): void {
    this.cartService.increaseQuantity(id);
  }

  decrease(id: number): void {
    this.cartService.decreaseQuantity(id);
  }

  remove(id: number): void {
    this.cartService.removeItem(id);
  }


  get itemCount(): number {
    return this.cartService.getItemCount();
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  get subtotal(): number {
    return this.cartService.getTotal();
  }

  get cgst(): number {
    return this.subtotal * 0.025;
  }

  get sgst(): number {
    return this.subtotal * 0.025;
  }

  get totalTax(): number {
    return this.cgst + this.sgst;
  }

  get total(): number {
    return this.subtotal + this.totalTax;
  }
}