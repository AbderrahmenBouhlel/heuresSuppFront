import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeSVGIconComponent } from './home-svgicon-component';

describe('HomeSVGIconComponent', () => {
  let component: HomeSVGIconComponent;
  let fixture: ComponentFixture<HomeSVGIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSVGIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeSVGIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
