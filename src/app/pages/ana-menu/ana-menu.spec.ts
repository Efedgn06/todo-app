import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnaMenu } from './ana-menu';

describe('AnaMenu', () => {
  let component: AnaMenu;
  let fixture: ComponentFixture<AnaMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnaMenu],
    }).compileComponents();

    fixture = TestBed.createComponent(AnaMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
