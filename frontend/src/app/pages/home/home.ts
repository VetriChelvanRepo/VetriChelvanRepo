import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/catalog.service';
import { CATEGORY_LABELS } from '../../core/models';
import { SeoService } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { Icon, IconName } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgOptimizedImage, Icon, RevealDirective, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private readonly catalog = inject(CatalogService);
  private readonly seo = inject(SeoService);

  protected readonly site = SITE;
  protected readonly featured = this.catalog.featured;
  protected readonly categoryLabels = CATEGORY_LABELS;
  protected readonly years = new Date().getFullYear() - SITE.founded;

  protected readonly stats = [
    { value: `${this.years}+`, label: 'Years of export excellence' },
    { value: '40+', label: 'Countries served' },
    { value: '25 t', label: 'Raw hair shipped every year' },
    { value: '100%', label: 'Traceable, single-donor hair' },
  ];

  protected readonly pillars: { icon: IconName; title: string; text: string }[] = [
    { icon: 'leaf', title: 'Ethically sourced', text: 'Voluntary temple offerings and fairly compensated donors — every batch documented from source to shipment.' },
    { icon: 'sparkle', title: 'Truly unprocessed', text: 'No acid baths, silicone coatings or chemical steaming. Just gentle herbal cleansing and air drying.' },
    { icon: 'scissors', title: 'Cuticle aligned', text: 'Hand-sorted root to tip so cuticles run in one direction — tangle-free for years, not weeks.' },
    { icon: 'shield', title: 'Inspected strand by strand', text: 'A five-point quality check on length, density, cuticle, lustre and odour before anything is packed.' },
    { icon: 'box', title: 'Private label ready', text: 'Custom packaging, branded bundles and drop-shipping support for growing hair brands.' },
    { icon: 'truck', title: 'Door-to-door shipping', text: 'DHL, FedEx and UPS express or sea freight, with export documentation handled end to end.' },
  ];

  protected readonly steps = [
    { title: 'Ethical collection', text: 'Hair offered at South Indian temples and by rural donors.' },
    { title: 'Sorting & grading', text: 'Separated by length, texture and donor, root to tip.' },
    { title: 'Gentle cleansing', text: 'Herbal wash, natural drying — never chemically stripped.' },
    { title: 'Artisan crafting', text: 'Hackled, drawn and wefted or ventilated by hand.' },
    { title: 'Final inspection', text: 'Five-point quality check, weighing and secure packing.' },
  ];

  protected readonly testimonials = [
    { quote: 'The consistency is remarkable — every shipment matches the last. Our clients ask for “the Indian hair” by name now.', name: 'Amara O.', role: 'Salon owner, London' },
    { quote: 'Real raw hair with intact cuticles. It lifts to 613 beautifully and lasts more than two years with proper care.', name: 'Jessica M.', role: 'Extension brand founder, Atlanta' },
    { quote: 'Transparent pricing, honest grading and shipments that clear customs without surprises. A true export partner.', name: 'Rui S.', role: 'Distributor, São Paulo' },
  ];

  protected readonly markets = ['United States', 'United Kingdom', 'Nigeria', 'South Africa', 'Brazil', 'France', 'Italy', 'Germany', 'UAE', 'Canada', 'Australia', 'Japan'];

  ngOnInit(): void {
    this.catalog.refresh();
    this.seo.update({
      title: 'Ethically sourced Indian raw hair',
      description:
        'Premium, unprocessed Indian temple hair, wefts, closures and frontals — ethically sourced in Chennai and exported to salons and brands in 40+ countries.',
      path: '/',
    });
  }
}
