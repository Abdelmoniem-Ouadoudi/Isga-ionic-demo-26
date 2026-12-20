import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <h1>{{ title() }}</h1>
    <p class="lead">{{ lead() }}</p>
  `,
})
export class HeaderComponent {
  title = input.required<string>();
  lead = input('');
}
