import {
  Component,
  AfterViewInit,
  ElementRef
} from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class Footer implements AfterViewInit {

  infos = [
    {
      icon: 'https://html.onertheme.com/babymart/assets/img/icon/phone.svg',
      title: 'Call Us 7/24',
      value: '+208-555-0112',
      color: '#19c6a7'
    },
    {
      icon: 'https://html.onertheme.com/babymart/assets/img/icon/email.svg',
      title: 'Make a Quote',
      value: 'happytoys@gmail.com',
      color: '#ff6b8a'
    },
    {
      icon: 'https://html.onertheme.com/babymart/assets/img/icon/time.svg',
      title: 'Opening Hour',
      value: 'Sunday - Fri: 9 aM - 6 pM',
      color: '#ff9f1c'
    },
    {
      icon: 'https://html.onertheme.com/babymart/assets/img/icon/location.svg',
      title: 'Our Location',
      value: '4517 Washington ave.',
      color: '#4fc3f7'
    }
  ];

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    const elements =
      this.elementRef.nativeElement.querySelectorAll('.fade-up');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            obs.unobserve(entry.target); // run once
          }
        });
      },
      {
        threshold: 0.15
      }
    );

    elements.forEach((el: Element) => observer.observe(el));
  }
}
