import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonBackButton, IonBadge, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardTitle,
  IonCheckbox, IonChip, IonContent, IonDatetime, IonHeader, IonIcon, IonInput, IonItem, IonLabel, IonList, IonMenuButton,
  IonListHeader, IonProgressBar, IonRadio, IonRadioGroup, IonRange, IonSearchbar, IonSegment,
  IonSegmentButton, IonSelect, IonSelectOption, IonSpinner, IonTextarea, IonTitle, IonToggle, IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heart, star } from 'ionicons/icons';

@Component({
  selector: 'app-ui',
  templateUrl: './ui.page.html',
  styleUrls: ['./ui.page.scss'],
  imports: [
    FormsModule, IonBackButton, IonBadge, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader,
    IonCardTitle, IonCheckbox, IonChip, IonContent, IonDatetime, IonHeader, IonIcon, IonInput, IonItem,
    IonLabel, IonList, IonMenuButton, IonListHeader, IonProgressBar, IonRadio, IonRadioGroup, IonRange, IonSearchbar,
    IonSegment, IonSegmentButton, IonSelect, IonSelectOption, IonSpinner, IonTextarea, IonTitle, IonToggle,
    IonToolbar,
  ],
})
export class UiPage {
  name = '';
  notes = '';
  toggle = true;
  checked = false;
  range = 40;
  segment = 'one';
  fruit = 'apple';
  radio = 'a';

  constructor() {
    addIcons({ heart, star });
  }
}
