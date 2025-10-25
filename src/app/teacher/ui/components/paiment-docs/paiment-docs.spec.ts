import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaimentDocs } from './paiment-docs';

describe('PaimentDocs', () => {
  let component: PaimentDocs;
  let fixture: ComponentFixture<PaimentDocs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaimentDocs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaimentDocs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
