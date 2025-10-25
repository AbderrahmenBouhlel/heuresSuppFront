import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeachingSummaryComponent } from './teaching-summary-component';

describe('TeachingSummaryComponent', () => {
  let component: TeachingSummaryComponent;
  let fixture: ComponentFixture<TeachingSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeachingSummaryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeachingSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
