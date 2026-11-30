import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  shape: 'tall' | 'wide' | 'square';
}

@Component({
  selector: 'app-gallery',
  imports: [RouterLink, NgOptimizedImage, Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
  host: {
    '(document:keydown.escape)': 'close()',
    '(document:keydown.arrowright)': 'step(1)',
    '(document:keydown.arrowleft)': 'step(-1)',
  },
})
export class Gallery implements OnInit {
  private readonly seo = inject(SeoService);

  protected readonly images: GalleryImage[] = [
    { src: '/images/hero.webp', alt: 'Long straight natural hair', caption: 'Natural Straight · 24"', shape: 'tall' },
    { src: '/images/waves.webp', alt: 'Soft natural waves', caption: 'Natural Wavy · 22"', shape: 'square' },
    { src: '/images/salon.webp', alt: 'Stylist installing extensions in a salon', caption: 'Salon partner install', shape: 'wide' },
    { src: '/images/curls.webp', alt: 'Voluminous natural curls', caption: 'Deep Curly · 18"', shape: 'tall' },
    { src: '/images/ocean.webp', alt: 'Long flowing hair by the sea', caption: 'Double Drawn Weft · 26"', shape: 'tall' },
    { src: '/images/finishing.webp', alt: 'Hair being styled with a dryer', caption: 'Finishing & styling', shape: 'square' },
    { src: '/images/heritage.webp', alt: 'Wavy hair down a woman’s back', caption: 'Single Drawn Weft · 20"', shape: 'square' },
    { src: '/images/styling.webp', alt: 'Curling long hair with tongs', caption: 'Heat styling test', shape: 'tall' },
  ];

  protected readonly openIndex = signal<number | null>(null);
  protected readonly current = computed(() => {
    const i = this.openIndex();
    return i === null ? null : this.images[i];
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Gallery',
      description: 'See the lustre, movement and texture of our unprocessed Indian raw hair, wefts and lace pieces.',
      path: '/gallery',
    });
  }

  protected open(index: number): void {
    this.openIndex.set(index);
  }

  protected close(): void {
    this.openIndex.set(null);
  }

  protected step(delta: number): void {
    const i = this.openIndex();
    if (i !== null) {
      this.openIndex.set((i + delta + this.images.length) % this.images.length);
    }
  }
}
