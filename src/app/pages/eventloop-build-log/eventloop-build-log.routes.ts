import { Routes } from '@angular/router';
import { LanguageService } from '../../i18n/language.service';
import { ACTIVE_TRANSLATIONS, APP_LANGUAGE } from '../../i18n/language.tokens';

const buildLogRoute = (language: 'en' | 'es'): Routes => [
  {
    path: '',
    pathMatch: 'full',
    providers: [
      LanguageService,
      { provide: APP_LANGUAGE, useValue: language },
      { provide: ACTIVE_TRANSLATIONS, useValue: {} },
    ],
    loadComponent: () =>
      import('./eventloop-build-log.component').then(
        m => m.EventloopBuildLogComponent
      ),
  },
];

export const englishBuildLogRoutes = buildLogRoute('en');
export const spanishBuildLogRoutes = buildLogRoute('es');
