import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card';
import { CategoryCard } from '../../components/category-card/category-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard, CategoryCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}