import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp, IonContent, IonHeader, IonItem, IonLabel, IonList, IonMenu, IonMenuToggle, IonRouterOutlet,
  IonTitle, IonToolbar,
} from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    IonApp, IonContent, IonHeader, IonItem, IonLabel, IonList, IonMenu, IonMenuToggle, IonRouterOutlet,
    IonTitle, IonToolbar, RouterLink, RouterLinkActive,
  ],
})
export class AppComponent {
  pages = [
    { title: 'Home', url: '/home' },
    { title: 'Calculs', url: '/calculs' },
    { title: 'UI', url: '/ui' },
  ];
}
