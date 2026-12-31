import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MoreAboutDeveloper } from './more-about-developer';

describe('MoreAboutDeveloper', () => {
  let component: MoreAboutDeveloper;
  let fixture: ComponentFixture<MoreAboutDeveloper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoreAboutDeveloper],
    }).compileComponents();

    fixture = TestBed.createComponent(MoreAboutDeveloper);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
