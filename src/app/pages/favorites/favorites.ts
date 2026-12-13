import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopStateService } from '../../services/shop-state.service';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
})
export class Favorites {
  constructor(public shopState: ShopStateService) {}

  removeFavoriteAt(index: number): void {
    const product = this.shopState.favorites[index];
    if (product) this.shopState.removeFromFavorites(product.id);
  }

  addToCartAt(index: number): void {
    const product = this.shopState.favorites[index];
    if (product) this.shopState.addToCart(product);
  }
}
