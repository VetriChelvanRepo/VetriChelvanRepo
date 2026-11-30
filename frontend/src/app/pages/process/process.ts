import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { Icon, IconName } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionHeading } from '../../shared/section-heading';

@Component({
  selector: 'app-process',
  imports: [RouterLink, NgOptimizedImage, Icon, RevealDirective, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './process.html',
  styleUrl: './process.scss',
})
export class Process implements OnInit {
  private readonly seo = inject(SeoService);

  protected readonly steps = [
    { title: 'Ethical collection', image: '/images/heritage.webp', text: 'Hair is offered voluntarily at South Indian temples or purchased directly from rural donors at fair prices. Each lot is documented with its source and date.' },
    { title: 'Sorting by hand', image: '/images/waves.webp', text: 'Our sorters separate every lot by length, texture and donor, keeping roots and tips aligned so the cuticle layer runs in a single direction.' },
    { title: 'Gentle herbal cleansing', image: '/images/ocean.webp', text: 'A slow wash in mild, herbal solutions followed by natural air drying. No acid baths, no silicone coatings — the hair keeps its natural lustre and strength.' },
    { title: 'Hackling & drawing', image: '/images/styling.webp', text: 'Hair is combed through steel hackles to remove short and broken strands, then drawn into single, double or super-double drawn grades.' },
    { title: 'Artisan crafting', image: '/images/salon.webp', text: 'Machine wefts are triple stitched; hand-tied wefts, closures and frontals are ventilated knot by knot by our master artisans on Swiss HD lace.' },
    { title: 'Inspection & dispatch', image: '/images/finishing.webp', text: 'A five-point inspection, precise weighing, vacuum-sealed packing and complete export documentation before every shipment leaves Chennai.' },
  ];

  protected readonly checks: { icon: IconName; title: string; text: string }[] = [
    { icon: 'search', title: 'Length accuracy', text: 'Measured straight, within ±0.5 inch of the stated length.' },
    { icon: 'scissors', title: 'Cuticle direction', text: 'Friction test to confirm every strand runs root to tip.' },
    { icon: 'sparkle', title: 'Lustre & softness', text: 'Natural sheen with no chemical residue or coating.' },
    { icon: 'hand', title: 'Shedding & tangling', text: 'Weft pull test and wet comb test on every batch.' },
    { icon: 'award', title: 'Weight & density', text: 'Every bundle weighed to the gram, with density verified.' },
  ];

  protected readonly grades = [
    { grade: 'Single Drawn', fullLength: '30 – 40%', look: 'Natural taper, thinner ends', bestFor: 'Everyday wear, natural look, value orders' },
    { grade: 'Double Drawn', fullLength: '60 – 70%', look: 'Thick from root to tip', bestFor: 'Full, voluminous installs, premium salons' },
    { grade: 'Super Double Drawn', fullLength: '85 – 90%', look: 'Blunt, uniform ends', bestFor: 'Luxury brands, bob & blunt-cut styles' },
  ];

  protected readonly logistics: { icon: IconName; title: string; text: string }[] = [
    { icon: 'truck', title: 'Express & sea freight', text: 'DHL, FedEx, UPS (3–7 days) or consolidated sea freight for bulk orders.' },
    { icon: 'shield', title: 'Secure payments', text: 'Bank wire (T/T), letters of credit, and PayPal for sample orders.' },
    { icon: 'globe', title: 'Export documentation', text: 'Commercial invoice, packing list, certificate of origin and customs support.' },
    { icon: 'box', title: 'Samples', text: 'Sample bundles shipped within 48 hours so you can feel the quality first.' },
  ];

  ngOnInit(): void {
    this.seo.update({
      title: 'Process & quality',
      description:
        'How we ethically collect, sort, cleanse and craft Indian raw hair — plus our five-point quality inspection, grading standards and export logistics.',
      path: '/process',
    });
  }
}
