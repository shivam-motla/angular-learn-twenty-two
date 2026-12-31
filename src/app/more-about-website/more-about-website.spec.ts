import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MoreAboutWebsite } from './more-about-website';

describe('MoreAboutWebsite', () => {
  let component: MoreAboutWebsite;
  let fixture: ComponentFixture<MoreAboutWebsite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoreAboutWebsite],
    }).compileComponents();

    fixture = TestBed.createComponent(MoreAboutWebsite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
