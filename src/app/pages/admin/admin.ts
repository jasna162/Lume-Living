import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  showAddForm = false;
  productAdded = false;

  productName = '';
  productPrice = '';
  productCategory = '';

  addProduct(): void {
    if (
      this.productName.trim() !== '' &&
      this.productPrice.trim() !== '' &&
      this.productCategory !== ''
    ) {
      this.productAdded = true;
      this.showAddForm = false;
      this.productName = '';
      this.productPrice = '';
      this.productCategory = '';
    }
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    this.productAdded = false;
  }
}