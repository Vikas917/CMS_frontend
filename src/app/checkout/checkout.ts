
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../services/cart';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatIconModule
  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class Checkout {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private cartService = inject(CartService);

  cartItems$ = this.cartService.cartItems$;

  deliveryCharge = 40;
  selectedPayment = 'cod';

  checkoutForm = this.fb.group({
    fullName: ['', Validators.required],
    phone: ['', [
      Validators.required,
      Validators.pattern(/^[6-9]\d{9}$/)
    ]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', Validators.required],
    city: ['', Validators.required],
    pincode: ['', [
      Validators.required,
      Validators.pattern(/^\d{6}$/)
    ]],
    landmark: ['']
  });

  // Price calculations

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
    return this.subtotal + this.totalTax + this.deliveryCharge;
  }

  // Place Order

  async placeOrder(): Promise<void> {

    if (this.cartService.getItemCount() === 0) {
      alert('Your cart is empty.');
      this.router.navigate(['/our-menu']);
      return;
    }

    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    if (this.selectedPayment === 'online') {
      alert(
        'Online payment gateway integration is not connected yet. Please select Cash on Delivery.'
      );
      return;
    }

    // Get cart items before clearing the cart
    const items = await firstValueFrom(this.cartItems$);

    // Generate Order ID
    const orderId = 'CAF-' + Date.now();

    // Prepare order details
    const order = {
      orderId,
      orderDate: new Date().toLocaleString('en-IN'),
      customer: this.checkoutForm.getRawValue(),
      items: items.map(item => ({ ...item })),
      subtotal: this.subtotal,
      cgst: this.cgst,
      sgst: this.sgst,
      deliveryCharge: this.deliveryCharge,
      total: this.total,
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending',
      orderStatus: 'Confirmed'
    };

    // Navigate to Order Confirmation page
    const navigated = await this.router.navigate(
      ['/order-confirmation', orderId],
      {
        state: { order }
      }
    );

    // Clear cart only after successful navigation
    if (navigated) {
      this.cartService.clearCart();
    }
  }

}
