import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageThreeResults } from './page-three-results';

describe('PageThreeResults', () => {
  let component: PageThreeResults;
  let fixture: ComponentFixture<PageThreeResults>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageThreeResults],
    }).compileComponents();

    fixture = TestBed.createComponent(PageThreeResults);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
