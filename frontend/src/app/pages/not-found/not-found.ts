import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .page-hero { min-height: 80vh; display: flex; align-items: center; }
    .actions { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 2.5rem; }
  `,
  template: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">Error 404</span>
        <h1 class="display-xl">This page has <em>slipped away.</em></h1>
        <p>The page you are looking for doesn't exist or has moved.</p>
        <div class="actions">
          <a routerLink="/" class="btn btn-light">Back to home <app-icon name="arrow" /></a>
          <a routerLink="/collection" class="btn btn-outline-light">View collection</a>
        </div>
      </div>
    </section>
  `,
})
export class NotFound implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({ title: 'Page not found', description: 'The page you are looking for could not be found.', path: '/404' });
  }
}
