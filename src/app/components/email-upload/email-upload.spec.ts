import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailUpload } from './email-upload';

describe('EmailUpload', () => {
  let component: EmailUpload;
  let fixture: ComponentFixture<EmailUpload>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailUpload]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailUpload);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
