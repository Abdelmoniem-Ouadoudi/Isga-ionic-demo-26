import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonInput, IonButton, IonButtons, IonMenuButton, IonLabel } from '@ionic/angular';

import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-calculs',
  templateUrl: './calculs.page.html',
  styleUrls: ['./calculs.page.scss'],
  imports: [IonButton, IonButtons, IonMenuButton, IonInput, IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, FormsModule, HeaderComponent],
})
export class CalculsPage {
  op1 = 0;
  op2 = 0;
  rslt: number | string = 0;

  add(): void {
    this.rslt = this.op1 + this.op2;
  }

  sub(): void {
    this.rslt = this.op1 - this.op2;
  }

  mul(): void {
    this.rslt = this.op1 * this.op2;
  }

  div(): void {
    this.rslt = this.op2 === 0 ? 'Division by zero' : this.op1 / this.op2;
  }
}
