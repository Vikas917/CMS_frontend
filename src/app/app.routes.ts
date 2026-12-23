
import { Routes } from '@angular/router';

import { FullComponent } from './layouts/full/full';
import { BestSeller } from './best-seller/best-seller';
import { Home } from './home/home';
import { AboutUs } from './about/about';
import { Login } from './auth/login/login';
import { Signup } from './auth/signup/signup';
import { AdminLogin } from './auth/admin-login/admin-login';
import { OurMenu } from './our-menu/our-menu';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { Dashboard } from './admin/dashboard/dashboard';
import { CustomerApprovals } from './admin/customer-approvals/customer-approvals';

export const routes: Routes = [

  // Authentication pages (without navbar)
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'admin-login', component: AdminLogin },

  // Main application
  {
    path: '',
    component: FullComponent,
    children: [
      { path: '', redirectTo: 'best-seller', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'best-seller', component: BestSeller },
      { path: 'our-menu', component: OurMenu },
      { path: 'about', component: AboutUs },
      { path: 'checkout', component: Checkout },
      { path: 'cart', component: Cart },
      { path: 'order-confirmation/:orderId', component: OrderConfirmation },
      { path: 'admin-dashboard', component: Dashboard },
      { path: 'admin-customers', component: CustomerApprovals }
    ]
  },

  { path: '**', redirectTo: 'home' }
];
