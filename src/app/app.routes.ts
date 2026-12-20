import { Routes } from '@angular/router';
import { FullComponent } from './layouts/full/full';
import { BestSeller } from './best-seller/best-seller';


export const routes: Routes = [
  {
    path: '',
    component: FullComponent,
    children: [
      { path: '', redirectTo: 'best-seller', pathMatch: 'full' },
      { path: 'best-seller', component: BestSeller },
    ],
  },
];
