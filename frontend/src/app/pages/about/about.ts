import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { Icon, IconName } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

@Component({
  selector: 'app-about',
  imports: [RouterLink, NgOptimizedImage, Icon, RevealDirective, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly site = SITE;

  protected readonly values: { icon: IconName; title: string; text: string }[] = [
    { icon: 'leaf', title: 'Respect', text: 'For the devotion behind every temple offering and the communities who make it possible.' },
    { icon: 'shield', title: 'Integrity', text: 'Honest grading, transparent pricing and no blending with non-Indian or synthetic fibre — ever.' },
    { icon: 'hand', title: 'Craftsmanship', text: 'Skills passed down through generations of sorters, hacklers and lace artisans in Tamil Nadu.' },
    { icon: 'globe', title: 'Partnership', text: 'Long-term relationships with salons, distributors and brands who grow with us year after year.' },
  ];

  protected readonly milestones = [
    { year: String(SITE.founded), text: 'Founded as a family hair-sorting workshop in Chennai.' },
    { year: '2014', text: 'First direct export shipments to the United Kingdom and Nigeria.' },
    { year: '2018', text: 'Opened our lace atelier for hand-ventilated closures and frontals.' },
    { year: '2022', text: 'Launched private-label programme for boutique hair brands.' },
    { year: 'Today', text: 'Serving partners in 40+ countries with a team of 120 artisans.' },
  ];

  ngOnInit(): void {
    this.seo.update({
      title: 'About us',
      description: `The story of ${SITE.name} — a Chennai family business exporting ethically sourced, unprocessed Indian raw hair to more than 40 countries.`,
      path: '/about',
    });
  }
}
