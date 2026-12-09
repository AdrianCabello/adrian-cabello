import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LanguageService } from '../../i18n/language.service';
import { GlyphFieldComponent } from '../../shared/components/glyph-field/glyph-field.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import {
  BUILD_AREAS,
  BUILD_FEATURES,
  BuildArea,
  BuildFeature,
  LocalizedText,
} from './eventloop-build-log.data';

const MONTHS: Record<'en' | 'es', string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
};

@Component({
  selector: 'app-eventloop-build-log',
  standalone: true,
  imports: [CommonModule, GlyphFieldComponent, RevealDirective],
  templateUrl: './eventloop-build-log.component.html',
  styleUrl: './eventloop-build-log.component.scss',
})
export class EventloopBuildLogComponent {
  protected readonly lang = inject(LanguageService).language;
  protected readonly areas = BUILD_AREAS;
  protected readonly total = BUILD_FEATURES.length;
  protected readonly selectedArea = signal<BuildArea | 'all'>('all');

  protected readonly groups = computed(() => {
    const selected = this.selectedArea();
    return BUILD_AREAS.filter(a => selected === 'all' || a.id === selected)
      .map(area => ({
        area,
        features: BUILD_FEATURES.filter(f => f.area === area.id).sort((a, b) =>
          b.month.localeCompare(a.month)
        ),
      }))
      .filter(group => group.features.length > 0);
  });

  protected readonly homeLink = computed(() => (this.lang() === 'es' ? '/es' : '/'));
  protected readonly otherLanguageLink = computed(() =>
    this.lang() === 'es' ? '/eventloop' : '/es/eventloop'
  );

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    const es = this.lang() === 'es';
    title.setTitle(
      es
        ? 'Todo lo que construí en EventLoop · Adrian Cabello'
        : 'Everything I built in EventLoop · Adrian Cabello'
    );
    meta.updateTag({
      name: 'description',
      content: es
        ? `${this.total} funciones que diseñé y construí en EventLoop, con imagen y detalle técnico.`
        : `${this.total} features I designed and built in EventLoop, with screenshots and technical detail.`,
    });
  }

  protected t(text: LocalizedText): string {
    return text[this.lang()];
  }

  protected count(area: BuildArea): number {
    return BUILD_FEATURES.filter(f => f.area === area).length;
  }

  protected monthLabel(month: string): string {
    const [year, m] = month.split('-');
    return `${MONTHS[this.lang()][Number(m) - 1]} ${year}`;
  }

  protected image(feature: BuildFeature, small = false): string {
    return `assets/images/eventloop-build/${feature.slug}${small ? '-480' : ''}.webp`;
  }

  protected select(area: BuildArea | 'all'): void {
    this.selectedArea.set(area);
  }
}
