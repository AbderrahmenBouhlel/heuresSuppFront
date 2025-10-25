import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargeHoraire } from './charge-horaire';

describe('ChargeHoraire', () => {
  let component: ChargeHoraire;
  let fixture: ComponentFixture<ChargeHoraire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChargeHoraire]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChargeHoraire);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
