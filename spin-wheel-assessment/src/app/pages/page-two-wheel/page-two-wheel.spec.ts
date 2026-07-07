import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageTwoWheel } from './page-two-wheel';

describe('PageTwoWheel', () => {
  let component: PageTwoWheel;
  let fixture: ComponentFixture<PageTwoWheel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageTwoWheel],
    }).compileComponents();

    fixture = TestBed.createComponent(PageTwoWheel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
