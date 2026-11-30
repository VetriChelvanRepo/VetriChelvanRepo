import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CatalogService } from '../../core/catalog.service';
import { CATEGORY_LABELS, ProductCategory } from '../../core/models';
import { SeoService } from '../../core/seo.service';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

type Filter = ProductCategory | 'ALL';

@Component({
  selector: 'app-collection',
  imports: [RouterLink, NgOptimizedImage, Icon, RevealDirective, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './collection.html',
  styleUrl: './collection.scss',
})
export class Collection implements OnInit {
  private readonly catalog = inject(CatalogService);
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);

  /** Bound from the `?category=` query parameter. */
  readonly category = input<string>();

  protected readonly labels = CATEGORY_LABELS;
  protected readonly filters: { value: Filter; label: string }[] = [
    { value: 'ALL', label: 'All' },
    ...(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((value) => ({ value, label: CATEGORY_LABELS[value] })),
  ];

  protected readonly active = computed<Filter>(() => {
    const value = this.category()?.toUpperCase();
    return value && value in CATEGORY_LABELS ? (value as ProductCategory) : 'ALL';
  });

  protected readonly products = computed(() => {
    const filter = this.active();
    const all = this.catalog.products();
    return filter === 'ALL' ? all : all.filter((p) => p.category === filter);
  });

  protected readonly lengthGuide = [
    { length: '10" – 14"', falls: 'Chin to shoulder', bundles: '2 – 3 bundles' },
    { length: '16" – 20"', falls: 'Shoulder to mid-back', bundles: '3 bundles' },
    { length: '22" – 26"', falls: 'Mid-back to waist', bundles: '3 – 4 bundles' },
    { length: '28" – 32"', falls: 'Waist to hip', bundles: '4 bundles' },
  ];

  ngOnInit(): void {
    this.catalog.refresh();
    this.seo.update({
      title: 'Raw hair collection',
      description:
        'Raw Indian bulk hair, single & double drawn wefts, hand-tied wefts, HD lace closures, frontals and custom wigs — wholesale prices on request.',
      path: '/collection',
    });
  }

  protected select(filter: Filter): void {
    this.router.navigate([], {
      queryParams: { category: filter === 'ALL' ? null : filter },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
