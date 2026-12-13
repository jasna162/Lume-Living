import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faHeart,
  faTrashCan,
  faArrowLeft,
  faArrowRight,
  faBoxOpen,
  faPlus,
  faMinus
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, FontAwesomeModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  faHeart = faHeart;
  faTrashCan = faTrashCan;
  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;
  faBoxOpen = faBoxOpen;
  faPlus = faPlus;
  faMinus = faMinus;
  showLiora = true;
  showNola = true;

  quantityLiora = 1;
  quantityNola = 1;

  get cartCount(): number {
    return (this.showLiora ? this.quantityLiora : 0) +
      (this.showNola ? this.quantityNola : 0);
  }

  get subtotal(): number {
    return (this.showLiora ? 1290 * this.quantityLiora : 0) +
      (this.showNola ? 349 * this.quantityNola : 0);
  }

  get shipping(): number {
    return this.subtotal >= 800 || this.subtotal === 0 ? 0 : 19;
  }

  get total(): number {
    return this.subtotal + this.shipping;
  }

  removeLiora(): void {
    this.showLiora = false;
  }

  removeNola(): void {
    this.showNola = false;
  }
}