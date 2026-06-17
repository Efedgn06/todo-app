import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kategoriler } from './kategoriler';

describe('Kategoriler', () => {
  let component: Kategoriler;
  let fixture: ComponentFixture<Kategoriler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kategoriler],
    }).compileComponents();

    fixture = TestBed.createComponent(Kategoriler);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
