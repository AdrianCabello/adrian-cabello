import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APP_LANGUAGE } from '../../i18n/language.tokens';
import { EventloopBuildLogComponent } from './eventloop-build-log.component';
import { BUILD_AREAS, BUILD_FEATURES } from './eventloop-build-log.data';

describe('EventloopBuildLogComponent', () => {
  const create = async (language: 'en' | 'es') => {
    await TestBed.configureTestingModule({
      imports: [EventloopBuildLogComponent],
      providers: [{ provide: APP_LANGUAGE, useValue: language }],
    }).compileComponents();
    const fixture: ComponentFixture<EventloopBuildLogComponent> =
      TestBed.createComponent(EventloopBuildLogComponent);
    fixture.detectChanges();
    return fixture;
  };

  it('lists every shipped feature with image and technical detail', async () => {
    const fixture = await create('en');
    const element = fixture.nativeElement as HTMLElement;
    const cards = element.querySelectorAll('[data-testid="build-log-card"]');

    expect(BUILD_FEATURES.length).toBe(36);
    expect(cards.length).toBe(BUILD_FEATURES.length);
    expect(cards[0].querySelector('img')?.getAttribute('src')).toContain(
      'assets/images/eventloop-build/'
    );
    expect(element.textContent).toContain('How it’s built');
    expect(
      element.querySelector('[data-testid="build-log-title"]')?.textContent
    ).toContain('Everything I built in');
  });

  it('gives every feature a known area and unique slug', () => {
    const areas = new Set(BUILD_AREAS.map(a => a.id));
    const slugs = new Set(BUILD_FEATURES.map(f => f.slug));
    expect(slugs.size).toBe(BUILD_FEATURES.length);
    expect(BUILD_FEATURES.every(f => areas.has(f.area))).toBeTrue();
  });

  it('filters by area', async () => {
    const fixture = await create('en');
    const element = fixture.nativeElement as HTMLElement;
    const aiButton = Array.from(
      element.querySelectorAll<HTMLButtonElement>('.build-log-chip')
    ).find(b => b.textContent?.includes('AI & MCP'));

    aiButton?.click();
    fixture.detectChanges();

    expect(
      element.querySelectorAll('[data-testid="build-log-card"]').length
    ).toBe(BUILD_FEATURES.filter(f => f.area === 'ai').length);
    expect(aiButton?.getAttribute('aria-pressed')).toBe('true');
  });

  it('renders Spanish copy on the Spanish route', async () => {
    const fixture = await create('es');
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Todo lo que construí en');
    expect(element.textContent).toContain('Cómo está hecho');
    expect(
      element
        .querySelector('[data-testid="build-log-language-link"]')
        ?.getAttribute('href')
    ).toBe('/eventloop');
  });
});
