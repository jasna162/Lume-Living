import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrashCan, faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import { ShopStateService } from '../../services/shop-state.service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, FontAwesomeModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  faTrashCan = faTrashCan;
  faPlus = faPlus;
  faMinus = faMinus;

  constructor(public shopState: ShopStateService) {}

  get cartCount(): number {
    return this.shopState.cartCount;
  }

  get subtotal(): number {
    return this.shopState.subtotal;
  }

  get shipping(): number {
    return this.subtotal >= 800 || this.subtotal === 0 ? 0 : 19;
  }

  get total(): number {
    return this.subtotal + this.shipping;
  }

  changeQuantityAt(index: number, amount: number): void {
    const item = this.shopState.cart[index];
    if (item) this.shopState.changeQuantity(item.product.id, amount);
  }

  removeProductAt(index: number): void {
    const item = this.shopState.cart[index];
    if (item) this.shopState.removeFromCart(item.product.id);
  }
}
