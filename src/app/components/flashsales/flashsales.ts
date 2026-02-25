import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChildren, QueryList, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-flashsales',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flashsales.html',
  styleUrls: ['./flashsales.css']
})
export class Flashsales implements AfterViewInit, OnDestroy {

  /* ===============================
     DATA
  =============================== */
  products = [
    { name: 'Ultricies At Torquent Dui', price: '₹12.00', oldPrice: '₹19.99', img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-4.png', badge: '-12%' },
    { name: 'White One-Piece Dress', price: '₹19.00', oldPrice: '₹26.99', img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-2.png', badge: 'Hot' },
    { name: 'Tinci Dunt Pharetra Soda', price: '₹30.00', oldPrice: '', img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-3.png', badge: '' },
    { name: 'The Playtime Excitement!', price: '₹30.00', oldPrice: '₹39.99', img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-5.png', badge: '-19%' },
    { name: 'Brown Lather Carriage', price: '₹19.00 - ₹27.00', oldPrice: '', img: 'https://html.onertheme.com/babymart/assets/img/product/post-card1-1.png', badge: '' }
  ];

  // Duplicated for loop effect
  loopProducts = [...this.products, ...this.products];

  /* ===============================
     LAYOUT STATE
  =============================== */
  @ViewChildren('cardRef') cards!: QueryList<ElementRef>;
  
  slideWidth = 0; // Will be calculated dynamically
  translateX = 0;
  
  autoTimer: any;
  autoDelay = 3500;

  isDragging = false;
  dragStartX = 0;
  dragStartTranslate = 0; // Store initial position

  showCursor = false;
  cursorX = 0;
  cursorY = 0;

  constructor(private elRef: ElementRef) {}

  ngAfterViewInit() {
    // Measure initial dimensions
    this.updateDimensions();
    
    // Start loop
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  /* ===============================
     DYNAMIC SIZING & SCROLL (THE FIX)
  =============================== */
  @HostListener('window:resize')
  onResize() {
    this.updateDimensions();
    this.snapToNearest(); // Re-align after resize
  }

  // Bind to wheel and touchmove to catch scrolling even if the window scroll event is blocked by a wrapper div
  @HostListener('document:wheel')
  @HostListener('document:touchmove')
  @HostListener('window:scroll')
  onScroll() {
    if (this.showCursor) {
      this.showCursor = false;
    }
    
    if (this.isDragging) {
      this.isDragging = false;
      this.snapToNearest();
      this.startAutoSlide();
    }
  }

  updateDimensions() {
    if (!this.cards || this.cards.length === 0) return;

    // Measure the first card to get exact rendered width
    const firstCardEl = this.cards.first.nativeElement;
    const cardWidth = firstCardEl.offsetWidth;
    
    // Get gap from computed style of track or hardcode if known (20px in CSS)
    // We can infer stride by checking distance between first and second card
    if (this.cards.length > 1) {
       const secondCardEl = this.cards.get(1)!.nativeElement;
       this.slideWidth = secondCardEl.offsetLeft - firstCardEl.offsetLeft;
    } else {
       // Fallback
       this.slideWidth = cardWidth + 20; 
    }
  }

  /* ===============================
     AUTO SLIDE
  =============================== */
  startAutoSlide() {
    this.stopAutoSlide(); // clear existing
    this.autoTimer = setInterval(() => {
      this.autoNext();
    }, this.autoDelay);
  }

  stopAutoSlide() {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
    }
  }

  autoNext() {
    // Slide one "page" (5 cards) or just one card?
    // Original behavior implied full page, but 1 by 1 is often smoother.
    // Sticking to 1 card slide for consistency with "slideWidth"
    const moveAmount = this.slideWidth * 1; 
    
    this.translateX += moveAmount;
    this.checkInfiniteLoop();
  }

  checkInfiniteLoop() {
    // Max width is half the list (since we doubled it)
    const totalRealWidth = this.products.length * this.slideWidth;
    
    if (this.translateX >= totalRealWidth) {
      // Seamlessly reset to 0 if we hit the end of the first set
      this.translateX = 0; 
    }
  }

  /* ===============================
     SNAP LOGIC
  =============================== */
  snapToNearest() {
    if (this.slideWidth === 0) return;

    // Snap to the nearest single card index
    const index = Math.round(this.translateX / this.slideWidth);
    this.translateX = index * this.slideWidth;
    
    // Check bounds
    const maxTranslate = (this.loopProducts.length - 5) * this.slideWidth; // Don't scroll into empty space
    if (this.translateX > maxTranslate) this.translateX = 0; 
    if (this.translateX < 0) this.translateX = 0;
  }

  /* ===============================
     MOUSE EVENTS
  =============================== */
  onEnter() {
    this.showCursor = true;
    this.stopAutoSlide();
  }

  onLeave() {
    this.showCursor = false;
    if (this.isDragging) {
      this.isDragging = false;
      this.snapToNearest();
    }
    this.startAutoSlide();
  }

  onMouseDown(event: MouseEvent) {
    if (event.button !== 0) return;
    this.isDragging = true;
    this.dragStartX = event.clientX;
    this.dragStartTranslate = this.translateX;
    this.stopAutoSlide();
  }

  onMouseUp() {
    if (this.isDragging) {
      this.isDragging = false;
      this.snapToNearest();
      this.startAutoSlide();
    }
  }

  onMouseMove(event: MouseEvent) {
    this.cursorX = event.clientX;
    this.cursorY = event.clientY;

    // If cursor was hidden by a scroll, show it again when the user moves the mouse inside the area
    if (!this.showCursor) {
      this.showCursor = true;
      this.stopAutoSlide();
    }

    if (!this.isDragging) return;

    const delta = this.dragStartX - event.clientX;
    this.translateX = this.dragStartTranslate + delta;
  }

  handleImageError(event: any) {
    event.target.src = 'https://via.placeholder.com/220x220?text=Product';
  }
}