import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageOneSplash } from './page-one-splash';

describe('PageOneSplash', () => {
  let component: PageOneSplash;
  let fixture: ComponentFixture<PageOneSplash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageOneSplash],
    }).compileComponents();

    fixture = TestBed.createComponent(PageOneSplash);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
