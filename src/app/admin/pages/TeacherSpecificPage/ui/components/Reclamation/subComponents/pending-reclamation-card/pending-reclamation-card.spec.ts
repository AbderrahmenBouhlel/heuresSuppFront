import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingReclamationCard } from './pending-reclamation-card';

describe('PendingReclamationCard', () => {
  let component: PendingReclamationCard;
  let fixture: ComponentFixture<PendingReclamationCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingReclamationCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingReclamationCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
