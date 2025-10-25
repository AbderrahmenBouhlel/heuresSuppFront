import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyDialog } from './my-dialog';

describe('MyDialog', () => {
  let component: MyDialog;
  let fixture: ComponentFixture<MyDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
