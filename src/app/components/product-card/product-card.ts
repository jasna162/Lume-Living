import { Component, Input } from '@angular/core';
import { Product } from '../../services/shop-state.service';

@Component({
  imports: [],
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
})
export class ProductCard {
  @Input({ required: true }) product!: Product;
}