import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryReclamationCard } from './history-reclamation-card';

describe('HistoryReclamationCard', () => {
  let component: HistoryReclamationCard;
  let fixture: ComponentFixture<HistoryReclamationCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryReclamationCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoryReclamationCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
