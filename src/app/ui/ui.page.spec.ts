import { TestBed } from '@angular/core/testing';

import { UiPage } from './ui.page';

describe('UiPage', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(UiPage);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
