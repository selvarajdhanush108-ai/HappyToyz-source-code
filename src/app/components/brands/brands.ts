import { Component, AfterViewInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-brands',
  standalone: true,
  templateUrl: './brands.html',
  styleUrls: ['./brands.css']
})
export class Brands implements AfterViewInit, OnDestroy {

  brands = [
    { img: 'https://html.onertheme.com/babymart/assets/img/brand/brand_1_5.png', name: 'Kids Play' },
    { img: 'https://html.onertheme.com/babymart/assets/img/brand/brand_1_7.png', name: 'Super' },
    { img: 'https://html.onertheme.com/babymart/assets/img/brand/brand_1_1.png', name: 'Kids Zone' },
    { img: 'https://html.onertheme.com/babymart/assets/img/brand/brand_1_2.png', name: 'Kiddo' },
    { img: 'https://html.onertheme.com/babymart/assets/img/brand/brand_1_3.png', name: 'Game' },
    { img: 'https://html.onertheme.com/babymart/assets/img/brand/brand_1_4.png', name: 'Kids Zone 2' },
    { img: 'https://html.onertheme.com/babymart/assets/img/brand/brand_1_6.png', name: 'Party' }
  ];

  slides = [...this.brands, ...this.brands];

  /** MUST MATCH CSS EXACTLY */
  private itemWidth = 130;
  private gap = 30;
  slideWidth = this.itemWidth + this.gap; // = 160

  currentIndex = 0;
  transitionEnabled = true;

  autoTimer!: number;
  autoDelay = 2500;

  ngAfterViewInit() {
    this.startAuto();
  }

  startAuto() {
    this.autoTimer = window.setInterval(() => {
      this.moveNext();
    }, this.autoDelay);
  }

  moveNext() {
    this.currentIndex++;

    if (this.currentIndex === this.brands.length) {

      setTimeout(() => {
        this.transitionEnabled = false;
        this.currentIndex = 0;

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            this.transitionEnabled = true;
          });
        });

      }, 450); // match CSS transition
    }
  }

  ngOnDestroy() {
    clearInterval(this.autoTimer);
  }

  get transformStyle(): string {
    return `translateX(-${this.currentIndex * this.slideWidth}px)`;
  }
}