import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

interface BestSellerItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag: string;
}

@Component({
  selector: 'app-best-seller',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  templateUrl: './best-seller.html',
  styleUrl: './best-seller.scss'
})
export class BestSeller {

  bestSellers: BestSellerItem[] = [
    {
      id: 1,
      name: 'Farmhouse Pizza',
      category: 'Pizza',
      description: 'A delicious combination of fresh vegetables, cheese and herbs.',
      price: 329,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700',
      tag: 'Bestseller'
    },
    {
      id: 2,
      name: 'Veg Biryani',
      category: 'Main Course',
      description: 'Fragrant basmati rice cooked with vegetables and aromatic spices.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700',
      tag: 'Customer Pick'
    },
    {
      id: 3,
      name: 'Creamy White Pasta',
      category: 'Pasta',
      description: 'Creamy white sauce pasta finished with herbs and cheese.',
      price: 219,
      image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700',
      tag: 'Popular'
    },
    {
      id: 4,
      name: 'Molten Chocolate Cake',
      category: 'Dessert',
      description: 'A rich chocolate treat with a soft, gooey centre.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700',
      tag: 'Must Try'
    }
  ];

}