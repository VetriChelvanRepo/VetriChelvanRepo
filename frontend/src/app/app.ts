import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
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
    <a class="skip-link" href="#main">Skip to content</a>
    <app-header />
    <main id="main">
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
}
