import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  color: string;
  material: string;
  image: string;
  isNew: boolean;
}

@Component({
  selector: 'app-shop',
  templateUrl: './shop.html',
  styleUrl: './shop.scss',
})
export class Shop {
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
    },
    {
      id: 5,
      name: 'Mizica Elora',
      category: 'Mize',
      price: 499,
      color: 'Rjava',
      material: 'Naravni les',
      image: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800',
      isNew: true
    },
    {
      id: 6,
      name: 'Kavč Mira',
      category: 'Kavči',
      price: 590,
      color: 'Bež',
      material: 'Bombaž',
      image: 'https://images.unsplash.com/photo-1550254478-ead40cc54513?w=800',
      isNew: true
    },
    {
      id: 7,
      name: 'Vaza Sora',
      category: 'Dodatki',
      price: 79,
      color: 'Bela',
      material: 'Keramika',
      image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800',
      isNew: false
    },
    {
      id: 8,
      name: 'Omarica Nera',
      category: 'Omarice',
      price: 420,
      color: 'Rjava',
      material: 'Naravni les',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
      isNew: false
    }
  ];

  selectedCategories: string[] = [];
  selectedColors: string[] = [];
  selectedMaterials: string[] = [];

  selectedPrice = 'all';
  sortBy = 'recommended';

  get filteredProducts(): Product[] {
    let result = this.products.filter(product => {
      const categoryMatch =
        this.selectedCategories.length === 0 ||
        this.selectedCategories.includes(product.category);

      const colorMatch =
        this.selectedColors.length === 0 ||
        this.selectedColors.includes(product.color);

      const materialMatch =
        this.selectedMaterials.length === 0 ||
        this.selectedMaterials.includes(product.material);

      let priceMatch = true;

      if (this.selectedPrice === 'under100') {
        priceMatch = product.price < 100;
      } else if (this.selectedPrice === '100-300') {
        priceMatch = product.price >= 100 && product.price <= 300;
      } else if (this.selectedPrice === '300-600') {
        priceMatch = product.price > 300 && product.price <= 600;
      } else if (this.selectedPrice === 'over600') {
        priceMatch = product.price > 600;
      }

      return categoryMatch && colorMatch && materialMatch && priceMatch;
    });

    if (this.sortBy === 'priceAsc') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'priceDesc') {
      result.sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'newest') {
      result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }

    return result;
  }

  toggleCategory(category: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;

    if (checked && !this.selectedCategories.includes(category)) {
      this.selectedCategories.push(category);
    } else {
      this.selectedCategories =
        this.selectedCategories.filter(item => item !== category);
    }
  }

  toggleColor(color: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;

    if (checked && !this.selectedColors.includes(color)) {
      this.selectedColors.push(color);
    } else {
      this.selectedColors =
        this.selectedColors.filter(item => item !== color);
    }
  }

  toggleMaterial(material: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;

    if (checked && !this.selectedMaterials.includes(material)) {
      this.selectedMaterials.push(material);
    } else {
      this.selectedMaterials =
        this.selectedMaterials.filter(item => item !== material);
    }
  }

  setPrice(event: Event): void {
    this.selectedPrice = (event.target as HTMLInputElement).value;
  }

  setSort(event: Event): void {
    this.sortBy = (event.target as HTMLSelectElement).value;
  }

  resetFilters(): void {
    this.selectedCategories = [];
    this.selectedColors = [];
    this.selectedMaterials = [];
    this.selectedPrice = 'all';
    this.sortBy = 'recommended';
  }

  isSelected(value: string, group: string): boolean {
    if (group === 'category') {
      return this.selectedCategories.includes(value);
    }

    if (group === 'color') {
      return this.selectedColors.includes(value);
    }

    if (group === 'material') {
      return this.selectedMaterials.includes(value);
    }

    return false;
  }
  isVisible(id: number): boolean {
    return this.filteredProducts.some(product => product.id === id);
  }

  getOrder(id: number): number {
    return this.filteredProducts.findIndex(product => product.id === id);
  }

}
