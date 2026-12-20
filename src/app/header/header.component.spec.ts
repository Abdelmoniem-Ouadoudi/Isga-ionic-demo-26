import { TestBed } from '@angular/core/testing';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  it('should render the title', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.componentRef.setInput('title', 'Hello');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('Hello');
  });
});
