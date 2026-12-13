
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card';
import { CategoryCard } from '../../components/category-card/category-card';
import { Product } from '../../services/shop-state.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard, CategoryCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  products: Product[] = [
    {
      id: 1,
      name: 'Kavč Liora',
      category: 'Kavči',
      price: 1290,
      color: 'Bež',
      material: 'Bombaž',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
      isNew: false
    },
    {
      id: 2,
      name: 'Klubska mizica Nola',
      category: 'Mize',
      price: 349,
      color: 'Rjava',
      material: 'Naravni les',
      image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=800',
      isNew: false
    },
    {
      id: 3,
      name: 'Stol Aria',
      category: 'Stoli',
      price: 189,
      color: 'Bež',
      material: 'Kovina',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800',
      isNew: true
    },
    {
      id: 4,
      name: 'Svetilka Elin',
      category: 'Razsvetljava',
      price: 129,
      color: 'Črna',
      material: 'Kovina',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
      isNew: false
    }
  ];
  categories = [
  {
    name: 'Dnevna soba',
    description: 'Prostor za sprostitev',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
    alt: 'Moderno opremljena dnevna soba'
  },
  {
    name: 'Jedilnica',
    description: 'Skupni trenutki za mizo',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900',
    alt: 'Elegantna jedilnica'
  },
  {
    name: 'Spalnica',
    description: 'Vaš kotiček miru',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900',
    alt: 'Udobno opremljena spalnica'
  },
  {
    name: 'Dodatki',
    description: 'Podrobnosti, ki štejejo',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900',
    alt: 'Dekorativni dodatki za dom'
  }
];
}
