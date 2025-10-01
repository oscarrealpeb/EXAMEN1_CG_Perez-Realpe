import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'card-advanced2',
    templateUrl: './card2.component.html',
    standalone: true,
    imports: [CardModule, ButtonModule]
})
export class Card2 {}