import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartYearSharedLayout } from './start-year-shared-layout';

describe('StartYearSharedLayout', () => {
  let component: StartYearSharedLayout;
  let fixture: ComponentFixture<StartYearSharedLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartYearSharedLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StartYearSharedLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
