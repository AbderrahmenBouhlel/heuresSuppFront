import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartYearProgressBar } from './start-year-progress-bar';

describe('StartYearProgressBar', () => {
  let component: StartYearProgressBar;
  let fixture: ComponentFixture<StartYearProgressBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartYearProgressBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StartYearProgressBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
