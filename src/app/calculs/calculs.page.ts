import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonMenuButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { HeaderComponent } from '../header/header.component';

type Op = '+' | '-' | '*' | '/';

const fmt = (n: number): string => n.toLocaleString('fr-FR', { maximumFractionDigits: 10 });

@Component({
  selector: 'app-calculs',
  templateUrl: './calculs.page.html',
  styleUrls: ['./calculs.page.scss'],
  imports: [
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonInput,
    IonMenuButton,
    IonTitle,
    IonToolbar,
    FormsModule,
    HeaderComponent,
  ],
})
export class CalculsPage {
  readonly ops: { op: Op; label: string; name: string }[] = [
    { op: '+', label: '+', name: 'Addition' },
    { op: '-', label: '−', name: 'Soustraction' },
    { op: '*', label: '×', name: 'Multiplication' },
    { op: '/', label: '÷', name: 'Division' },
  ];

  op1: number | string = 0;
  op2: number | string = 0;
  rslt: number | string = 0;
  expression = '';

  get isError(): boolean {
    return typeof this.rslt === 'string';
  }

  get display(): string {
    return typeof this.rslt === 'number' ? fmt(this.rslt) : this.rslt;
  }

  calculate(op: Op): void {
    const a = Number(this.op1);
    const b = Number(this.op2);
    const sign = this.ops.find((o) => o.op === op)?.label ?? op;
    this.expression = `${fmt(a)} ${sign} ${fmt(b)}`;
    if (op === '/' && b === 0) {
      this.rslt = 'Division par zéro impossible';
      return;
    }
    this.rslt = { '+': a + b, '-': a - b, '*': a * b, '/': a / b }[op];
  }
}
