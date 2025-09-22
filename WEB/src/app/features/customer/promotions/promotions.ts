import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Promotion } from '../../../core/models/promotion.model';

@Component({
  selector: 'app-promotions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promotions.html',
  styleUrl: './promotions.scss'
})
export class PromotionsComponent implements OnInit {
  promotions: Promotion[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadPromotions();
  }

  loadPromotions(): void {
    this.promotions = [
      {
        id: '1',
        title: 'Zimski popust',
        description: 'Specijalna ponuda za sve zimske proslave - 20% popusta na rođendanske proslave!',
        discount: 20,
        validUntil: '2025-03-31',
        imageUrl: 'assets/images/birthday.jpg'
      },
      {
        id: '2',
        title: 'Paket za venčanja',
        description: 'Kompletan paket organizacije venčanja sa 15% popusta za rezervacije do kraja godine',
        discount: 15,
        validUntil: '2025-12-31',
        imageUrl: 'assets/images/wedding.jpg'
      },
      {
        id: '3',
        title: 'Rođendanski specijal',
        description: 'Za proslave 18. rođendana - besplatna torta i dekoracija uz standardni paket!',
        discount: 10,
        validUntil: '2025-06-30',
        imageUrl: 'assets/images/birthday18.jpg'
      },
      {
        id: '4',
        title: 'Grupni popust',
        description: 'Za događaje sa više od 50 gostiju - 25% popusta na ukupnu cenu',
        discount: 25,
        validUntil: '2025-09-30',
        imageUrl: 'assets/images/event.jpg'
      }
    ];
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }

  viewPromotion(promotion: Promotion): void {
    this.router.navigate(['/events']);
  }
}