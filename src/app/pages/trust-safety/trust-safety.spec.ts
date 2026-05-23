import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrustSafety } from './trust-safety';

describe('TrustSafety', () => {
  let component: TrustSafety;
  let fixture: ComponentFixture<TrustSafety>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrustSafety],
    }).compileComponents();

    fixture = TestBed.createComponent(TrustSafety);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
