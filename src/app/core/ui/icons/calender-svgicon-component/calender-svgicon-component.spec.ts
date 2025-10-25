import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalenderSVGIconComponent } from './calender-svgicon-component';

describe('CalenderSVGIconComponent', () => {
  let component: CalenderSVGIconComponent;
  let fixture: ComponentFixture<CalenderSVGIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalenderSVGIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalenderSVGIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
