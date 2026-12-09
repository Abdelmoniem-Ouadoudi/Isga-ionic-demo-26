import { TestBed } from '@angular/core/testing';

import { CalculsPage } from './calculs.page';

describe('CalculsPage', () => {
  let page: CalculsPage;

  beforeEach(() => {
    const fixture = TestBed.createComponent(CalculsPage);
    page = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compute', () => {
    page.op1 = 6;
    page.op2 = 3;
    page.add();
    expect(page.rslt).toBe(9);
    page.div();
    expect(page.rslt).toBe(2);
  });

  it('should guard division by zero', () => {
    page.op2 = 0;
    page.div();
    expect(page.rslt).toBe('Division by zero');
  });
});
