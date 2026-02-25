import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {

  categories: string[] = [
    'Game And toy',
    'Kid Clothing',
    'Kid Books',
    'Indoor Play',
    'Smart Toys'
  ];

  selectedCategory: string = 'Categories';
  searchText: string = '';

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  search() {
    console.log({
      category: this.selectedCategory,
      search: this.searchText
    });
  }
}
