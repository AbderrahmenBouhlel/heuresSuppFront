import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetpOnePage } from './setp-one-page';

describe('SetpOnePage', () => {
  let component: SetpOnePage;
  let fixture: ComponentFixture<SetpOnePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetpOnePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetpOnePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
