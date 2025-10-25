import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogoutSVGIconComponent } from './logout-svgicon-component';

describe('LogoutSVGIconComponent', () => {
  let component: LogoutSVGIconComponent;
  let fixture: ComponentFixture<LogoutSVGIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogoutSVGIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogoutSVGIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
