import { Component, ElementRef, AfterViewInit, OnDestroy, signal, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-trending-items',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './trending-items.html',
  styleUrls: ['./trending-items.css']
})
export class TrendingItems implements AfterViewInit, OnDestroy {
  categories = ['All Items', 'Kid Toys', 'Outdoor Toy', 'Kid Books', 'Kid Clothing'];
  activeCategory = signal('All Items');
  isFiltering = signal(false);

  products = [
    {
      name: 'Brown Lather Carriage',
      price: '₹19.00 - ₹27.00',
      oldPrice: '',
      img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-4.png',
      badge: '',
      category: 'Outdoor Toy'
    },
    {
      name: 'The Playtime Excitement!',
      price: '₹30.00',
      oldPrice: '₹39.99',
      img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-2.png',
      badge: '',
      category: 'Kid Toys'
    },
    {
      name: 'Ultricies At Torquent Dui',
      price: '₹12.00',
      oldPrice: '₹19.99',
      img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-3.png',
      badge: '',
      category: 'Kid Books'
    },
    {
      name: 'White One-Piece Dress',
      price: '₹19.00',
      oldPrice: '₹26.99',
      img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-1.png',
      badge: '',
      category: 'Kid Clothing'
    },
    {
      name: 'Premium Lather Carriage',
      price: '₹19.00 - ₹27.00',
      oldPrice: '',
      img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-4.png',
      badge: '',
      category: 'Outdoor Toy'
    },
    {
      name: 'Classic Lather Carriage',
      price: '₹19.00 - ₹27.00',
      oldPrice: '',
      img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-4.png',
      badge: '',
      category: 'Kid Toys'
    }
  ];

  filteredProducts = signal([...this.products]);
  private observer!: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    // Standard intersection observer logic for fade-ups
    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1 }
    );
    this.observeElements();
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  // Hook elements again whenever the DOM updates (e.g. after filtering finishes)
  observeElements(): void {
    setTimeout(() => {
      this.el.nativeElement
        .querySelectorAll('.fade-up')
        .forEach((el: HTMLElement) => {
          this.observer.observe(el);
        });
    }, 50);
  }

  setCategory(cat: string) {
    if (this.activeCategory() === cat || this.isFiltering()) return;

    // Trigger exit animation
    this.isFiltering.set(true);
    this.activeCategory.set(cat);

    // Wait for the CSS exit animation to finish, then swap data
    setTimeout(() => {
      if (cat === 'All Items') {
        this.filteredProducts.set([...this.products]);
      } else {
        this.filteredProducts.set(this.products.filter(p => p.category === cat));
      }
      
      // Stop filtering state to trigger the standard fade-up entry
      this.isFiltering.set(false);
      this.observeElements();
    }, 300); // 300ms matches the transition duration in CSS
  }
}