import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton } from '@ionic/angular';

import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, RouterLink, HeaderComponent],
})
export class HomePage {
  links = [
    { url: '/calculs', title: 'Calculs', text: 'Additionner, soustraire, multiplier et diviser.' },
    { url: '/ui', title: 'Composants UI', text: 'Boutons, formulaires, cartes et plus encore.' },
  ];
}
