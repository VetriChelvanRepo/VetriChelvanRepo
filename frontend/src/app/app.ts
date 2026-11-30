import { DOCUMENT, ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { SITE } from './core/site.config';
import { Icon } from './shared/icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app.scss',
  template: `
    <a class="skip-link" href="#main" (click)="skipToContent($event)">Skip to content</a>
    <app-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
    <a
      class="whatsapp-fab"
      [href]="'https://wa.me/' + site.whatsapp"
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
    >
      <app-icon name="whatsapp" [strokeWidth]="1.8" />
    </a>
  `,
})
export class App {
  protected readonly site = SITE;
  private readonly document = inject(DOCUMENT);

  constructor() {
    const scroller = inject(ViewportScroller);
    let lastPath: string | null = null;
    // Scroll to top only when the page changes, not when just the query string (e.g. a filter) changes.
    inject(Router)
      .events.pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        const path = e.urlAfterRedirects.split(/[?#]/)[0];
        if (path !== lastPath && !e.urlAfterRedirects.includes('#')) {
          scroller.scrollToPosition([0, 0]);
        }
        lastPath = path;
      });
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.document.getElementById('main')?.focus();
  }
}
