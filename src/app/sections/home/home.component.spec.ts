import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should present Adrian’s experience in the hero', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(
      element.querySelector('[data-testid="home-role-summary"]')?.textContent
    ).toContain('9+ years of experience');
  });

  it('should position Adrian as a senior full-stack engineer', () => {
    const element: HTMLElement = fixture.nativeElement;
    const stats = element.querySelector(
      '[data-testid="home-proof-points"]'
    )?.textContent;

    expect(element.textContent).toContain('Senior Full-Stack Engineer');
    expect(stats).toContain('Project development experience');
    expect(stats).toContain('Full stack');
    expect(stats).toContain('Projects delivered');
    expect(stats).toContain('AI experience');
    expect(element.textContent).not.toContain('Go + Node');
    expect(element.textContent).not.toContain('Golang/Node');
  });

  it('should present the AI coding experience and EventLoop metrics', () => {
    const element: HTMLElement = fixture.nativeElement;
    const summary = element.querySelector(
      '[data-testid="home-ai-experience-summary"]'
    )?.textContent;

    expect(summary).toContain('coding with AI since early 2023');
    expect(summary).toContain('almost 10,000 tickets sold');
  });

  it('should not rewrite the historical Angular migration', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).not.toContain('migrated to Angular 22');
  });
});
