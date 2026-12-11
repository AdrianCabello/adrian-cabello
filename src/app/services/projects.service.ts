import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { ADRIAN_CLIENT_ID, getApiBaseUrl } from './api-url';

export interface Project {
  id?: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  images: string[];
  instagram?: string;
  website?: string;
  clientName?: string;
  role?: string;
  outcomes?: string[];
  featured?: boolean;
  imageLabels?: string[];
  platformNote?: string;
  producerSetupUrl?: string;
  metrics?: ProjectMetric[];
  videos?: ProjectVideo[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectVideo {
  src: string;
  poster: string;
  label: string;
}

interface BackendGalleryItem {
  id: string;
  url: string;
}

interface BackendProject {
  id: string;
  name: string;
  description?: string | null;
  longDescription?: string | null;
  url?: string | null;
  demoUrl?: string | null;
  githubUrl?: string | null;
  technologies?: string[] | null;
  gallery?: BackendGalleryItem[];
  coverImage?: BackendGalleryItem | null;
  client?: {
    name?: string | null;
  };
}

interface PaginatedBackendProjects {
  data: BackendProject[];
}

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private readonly apiBaseUrl = getApiBaseUrl();

  private readonly fallbackProjects: Project[] = [
    {
      title: 'EventLoop',
      role: 'Founder & Tech Lead',
      description:
        'I founded EventLoop and built it end to end: an event platform where producers sell tickets, run the door and the bar, and get paid straight into their own Mercado Pago account. It runs in production with producers in 5 cities.',
      metrics: [
        { value: '5', label: 'cities in production' },
        { value: '~10k', label: 'tickets sold' },
        { value: '80%', label: 'scanned at the door' },
        { value: '~USD 90k', label: 'processed in sales' },
      ],
      outcomes: [
        "Split payments with Mercado Pago, the Stripe Connect model: each producer connects their own account via OAuth and EventLoop's fee is taken as a marketplace fee in the same payment. Webhooks confirm every payment, idempotently, before a ticket is issued.",
        "Electronic invoicing to ARCA, Argentina's tax agency, for every sale.",
        'A point of sale for bars that keeps selling without internet and syncs when the connection returns, with cash sessions and Z reports.',
        'Real-time sales and door scans pushed over WebSockets from a Go backend to the Angular dashboard and the React Native app.',
        'An MCP server so producers can ask Claude about their sales, stock and events, plus the task board my AI agents read and update: more than 1,100 tasks shipped through it.',
        'Branded producer and artist sites on their own custom domains.',
        'I own product, UX, architecture, backend and every production release.',
      ],
      tech: [
        'Angular 22',
        'React Native',
        'Go',
        'Node.js',
        'PostgreSQL',
        'WebSockets',
        'Mercado Pago',
        'MCP',
      ],
      link: 'https://eventloop.ar',
      images: [
        '../../../assets/images/eventloop-home.webp',
        '../../../assets/images/eventloop-access-control.webp',
        '../../../assets/images/eventloop-public-event.webp',
        '../../../assets/images/eventloop-event-dashboard.webp',
        '../../../assets/images/eventloop-live-checkins.webp',
        '../../../assets/images/eventloop-mercadopago.webp',
        '../../../assets/images/eventloop-ticket-pricing.webp',
        '../../../assets/images/eventloop-pos-sale.webp',
        '../../../assets/images/eventloop-pos-cash.webp',
        '../../../assets/images/eventloop-pos-z-report.webp',
        '../../../assets/images/eventloop-ai-task-board.webp',
        '../../../assets/images/eventloop-producer-identity.webp',
      ],
      imageLabels: [
        'EventLoop home: sell, run and close your event',
        'Access control landing',
        'Public event page and ticket selection',
        'Live event dashboard · Test event',
        'Real-time door check-ins',
        'Mercado Pago connection and fees',
        'Ticket pricing: service charge or QR packs',
        'Bar point of sale',
        'Cash payment and change',
        'Z report at cash close',
        'Task board my AI agents work from',
        'Producer identity & public profile',
      ],
      videos: [
        {
          src: '../../../assets/videos/eventloop-walkthrough.mp4',
          poster: '../../../assets/images/eventloop-video-poster.webp',
          label: 'Product walkthrough · 1 min',
        },
      ],
      clientName: 'EventLoop',
      website: 'https://eventloop.ar',
      producerSetupUrl: 'https://eventloop.ar/crear-productora',
      instagram: 'https://instagram.com/eventloop.ar',
      featured: true,
    },
    {
      title: 'Adricted',
      role: 'Artist website · Powered by EventLoop',
      description:
        'A branded artist website generated from EventLoop and published on adricted.com through the platform’s custom-domain offering.',
      outcomes: [
        'Brings events, music, galleries, biography and verified channels into one profile.',
        'Uses EventLoop as the content platform while the artist owns the public domain.',
      ],
      tech: ['EventLoop', 'Custom domains', 'Angular', 'Media platform'],
      link: 'https://adricted.com',
      images: [
        '../../../assets/images/eventloop-artist-adricted.webp',
        '../../../assets/images/eventloop-artist-events.webp',
        '../../../assets/images/eventloop-artist-gallery.webp',
        '../../../assets/images/eventloop-artist-music.jpg',
        '../../../assets/images/eventloop-artist-event-photos.jpg',
        '../../../assets/images/eventloop-artist-channels.jpg',
      ],
      imageLabels: [
        'Live artist profile on adricted.com',
        'Artist events',
        'Artist media gallery',
        'Music and video sets',
        'Event photo archive',
        'Official channels and booking',
      ],
      clientName: 'Adricted',
      website: 'https://adricted.com',
      instagram: 'https://instagram.com/adricted__',
      platformNote: 'Custom domain · Content managed inside EventLoop',
    },
    {
      title: 'La Posta',
      role: 'Custom event site · Powered by EventLoop',
      description:
        'A one-off event site I designed for La Posta, a full day of talks for content creators, running in production on EventLoop with its own editorial look.',
      outcomes: [
        'Custom design on top of EventLoop: bold typography, the talk lineup, the day’s schedule and the venue, all driven by the event’s data.',
        'Speaker profiles and a closing panel managed from EventLoop, so the organizer updates the lineup without touching code.',
        'Sells in-person and online tickets; online tickets unlock the live stream inside EventLoop, plus 30 days of recordings.',
      ],
      tech: ['EventLoop', 'Angular', 'Custom design', 'Live streaming'],
      link: 'https://eventloop.ar/e/la-posta-charlas-para-creadores-de-contenido-211',
      images: [
        '../../../assets/images/la-posta-hero.webp',
        '../../../assets/images/la-posta-format.webp',
        '../../../assets/images/la-posta-speakers.webp',
        '../../../assets/images/la-posta-schedule.webp',
      ],
      imageLabels: [
        'Event hero with ticket options',
        'Format: in person, online and recordings',
        'Talks and speakers',
        'Schedule and venue',
      ],
      clientName: 'La Posta',
      website:
        'https://eventloop.ar/e/la-posta-charlas-para-creadores-de-contenido-211',
      platformNote: 'Custom design · Running in production on EventLoop',
    },
    {
      title: 'The Groove Society',
      role: 'Custom producer site · Powered by EventLoop',
      description:
        'A custom site for The Groove Society, a producer of sunset house experiences in Mar del Plata, built as a reusable EventLoop template driven by the producer’s theme.',
      outcomes: [
        'Live radio built into the page: their media partner’s FM station plays straight from the site.',
        'Sponsor plans for brands, each with its own request button, plus the full press kit: concept, format, music, food and technical production.',
        'Artists who played their dates, the next event with tickets and directions, designed mobile first.',
        'Nothing is hardcoded for them: the design comes from the theme settings, so any producer can use it with their own identity.',
      ],
      tech: ['EventLoop', 'Angular', 'Theming', 'Live radio'],
      link: 'https://eventloop.ar/p/107',
      images: [
        '../../../assets/images/groove-society-hero.webp',
        '../../../assets/images/groove-society-radio.webp',
        '../../../assets/images/groove-society-concept.webp',
        '../../../assets/images/groove-society-artists.webp',
        '../../../assets/images/groove-society-sponsors.webp',
        '../../../assets/images/groove-society-mobile.webp',
      ],
      imageLabels: [
        'Sunset house hero and next event',
        'Live radio inside the site',
        'Concept and experience',
        'Artists who played their dates',
        'Sponsor plans for brands',
        'Mobile-first design',
      ],
      clientName: 'The Groove Society',
      website: 'https://eventloop.ar/p/107',
      platformNote: 'Custom design · Reusable EventLoop template',
    },
    {
      title: 'Haircut & Chill',
      role: 'Client website',
      description:
        'A conversion-focused website for JuanSe Favoretti’s hair studio in Tandil, combining a strong editorial identity with clear services, haircut inspiration and direct booking paths.',
      outcomes: [
        'Designed the experience around the studio’s relaxed, craft-led identity.',
        'Connected Calendly, WhatsApp and Instagram so visitors can book through their preferred channel.',
        'Built a filterable haircut catalogue that turns visual inspiration into a useful consultation tool.',
      ],
      tech: ['Angular', 'TypeScript', 'Responsive UX', 'Booking integration'],
      link: 'https://hcpeluqueria.com',
      images: [
        '../../../assets/images/hcpeluqueria.webp',
        '../../../assets/images/hcpeluqueria-services.webp',
        '../../../assets/images/hcpeluqueria-cuts.webp',
        '../../../assets/images/hcpeluqueria-juanse.png',
        '../../../assets/images/hcpeluqueria-booking.jpg',
      ],
      imageLabels: [
        'Haircut & Chill website',
        'Haircut & Chill services',
        'Filterable haircut catalogue',
        'Meet the barber',
        'Booking and contact options',
      ],
      clientName: 'JuanSe Favoretti',
      website: 'https://hcpeluqueria.com',
      instagram: 'https://www.instagram.com/haircut.andchill/',
    },
    {
      title: 'Leonela Cabello',
      role: 'Client website',
      description:
        'A professional website for an independent lawyer, translating complex legal services into a clear, approachable experience built around trust and easy first contact.',
      outcomes: [
        'Structured six legal service areas so visitors can quickly understand where to start.',
        'Created a confident editorial identity that balances professionalism with a personal presence.',
        'Integrated WhatsApp and Calendly as direct conversion paths for prospective clients.',
      ],
      tech: ['Angular', 'TypeScript', 'Responsive UX', 'SEO'],
      link: 'https://leonelacabello.com',
      images: [
        '../../../assets/images/leonelacabello.webp',
        '../../../assets/images/leonelacabello-services.webp',
        '../../../assets/images/leonelacabello-process.webp',
        '../../../assets/images/leonelacabello-activity.jpg',
      ],
      imageLabels: [
        'Leonela Cabello legal website',
        'Legal practice areas',
        'Client process',
        'Professional activity gallery',
      ],
      clientName: 'Leonela Cabello',
      website: 'https://leonelacabello.com',
      instagram: 'https://www.instagram.com/legalcloser/',
    },
    {
      title: 'Lautaro Vulcano',
      role: 'Selected client work',
      description:
        'A focused portfolio for a visual designer, shaped around clear communication, responsive presentation and an easy path from work samples to contact.',
      outcomes: [
        'Designed and delivered the responsive Angular experience.',
        'Created a visual system tailored to the client’s identity.',
      ],
      tech: ['Angular', 'TypeScript', 'Tailwind CSS'],
      link: 'https://lautarovulcano.com',
      images: [
        '../../../assets/images/lautarovulcano.webp',
        '../../../assets/images/lautarovulcano-2.webp',
        '../../../assets/images/lautarovulcano-3.webp',
        '../../../assets/images/lautarovulcano-4.webp',
        '../../../assets/images/lautarovulcano-services.webp',
      ],
      imageLabels: [
        'Lautaro Vulcano homepage',
        'Selected web projects',
        'Visual identity work archive',
        'Design services',
        'Monthly content service',
      ],
      clientName: 'Lautaro Vulcano',
      website: 'https://lautarovulcano.com',
      instagram: 'https://instagram.com/lautarovulcano',
    },
  ];

  // Exponemos los datos como un signal
  projects = signal<Project[]>(this.fallbackProjects);

  constructor(
    private readonly http: HttpClient,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.loadPublicProjects();
    }
  }

  getProjects() {
    return this.projects.asReadonly();
  }

  private loadPublicProjects(): void {
    this.http
      .get<PaginatedBackendProjects>(
        `${this.apiBaseUrl}/projects/client/${ADRIAN_CLIENT_ID}/public?limit=20`
      )
      .pipe(
        map(response =>
          this.curateProjects(
            response.data.map(project => this.mapProject(project))
          )
        ),
        catchError(() => of(this.fallbackProjects))
      )
      .subscribe(projects => {
        this.projects.set(projects.length ? projects : this.fallbackProjects);
      });
  }

  private curateProjects(projects: Project[]): Project[] {
    const curated = this.fallbackProjects.map(fallback => {
      const backendProject = projects.find(
        project => project.title.toLowerCase() === fallback.title.toLowerCase()
      );

      if (!backendProject) {
        return fallback;
      }

      if (fallback.featured) {
        return { ...fallback, id: backendProject.id };
      }

      return {
        ...fallback,
        ...backendProject,
        id: backendProject.id,
        images: [
          ...fallback.images,
          ...backendProject.images.filter(
            image => !fallback.images.includes(image)
          ),
        ],
        role: backendProject.role ?? fallback.role,
        outcomes: backendProject.outcomes?.length
          ? backendProject.outcomes
          : fallback.outcomes,
        website: backendProject.website ?? fallback.website,
        instagram: backendProject.instagram ?? fallback.instagram,
        featured: fallback.featured,
        imageLabels: fallback.imageLabels,
        platformNote: fallback.platformNote,
      };
    });

    const curatedTitles = new Set(
      curated.map(project => project.title.toLowerCase())
    );
    return [
      ...curated,
      ...projects.filter(
        project => !curatedTitles.has(project.title.toLowerCase())
      ),
    ];
  }

  private mapProject(project: BackendProject): Project {
    const images = [
      ...(project.coverImage?.url ? [project.coverImage.url] : []),
      ...(project.gallery?.map(item => item.url) ?? []),
    ].filter((url, index, list) => list.indexOf(url) === index);

    return {
      id: project.id,
      title: project.name,
      description: project.description ?? project.longDescription ?? '',
      tech: Array.isArray(project.technologies) ? project.technologies : [],
      link: project.demoUrl ?? project.url ?? project.githubUrl ?? '#',
      images: images.length
        ? images
        : ['../../../assets/images/project-placeholder.webp'],
      clientName: project.client?.name ?? undefined,
      website: project.demoUrl ?? project.url ?? undefined,
    };
  }
}
