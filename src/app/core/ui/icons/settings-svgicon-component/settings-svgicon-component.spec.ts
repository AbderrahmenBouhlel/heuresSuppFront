import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsSVGIconComponent } from './settings-svgicon-component';

describe('SettingsSVGIconComponent', () => {
  let component: SettingsSVGIconComponent;
  let fixture: ComponentFixture<SettingsSVGIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsSVGIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingsSVGIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
