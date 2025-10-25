import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParameterPage } from './parameter-page';

describe('ParameterPage', () => {
  let component: ParameterPage;
  let fixture: ComponentFixture<ParameterPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParameterPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
