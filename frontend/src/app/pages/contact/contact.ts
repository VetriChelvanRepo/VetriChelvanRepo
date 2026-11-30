import { ChangeDetectionStrategy, Component, OnInit, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/catalog.service';
import { EnquiryService } from '../../core/enquiry.service';
import { EnquiryRequest } from '../../core/models';
import { SeoService } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-contact',
  imports: [RouterLink, ReactiveFormsModule, Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly enquiries = inject(EnquiryService);
  private readonly catalog = inject(CatalogService);
  private readonly seo = inject(SeoService);

  /** Pre-selects a product when arriving from `?product=<slug>`. */
  readonly product = input<string>();

  protected readonly site = SITE;
  protected readonly products = this.catalog.products;
  protected readonly status = signal<Status>('idle');
  protected readonly reference = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(160)]],
    phone: ['', [Validators.maxLength(40)]],
    company: ['', [Validators.maxLength(160)]],
    country: ['', [Validators.required, Validators.maxLength(80)]],
    productInterest: [''],
    quantity: ['', [Validators.maxLength(80)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(4000)]],
    website: [''],
  });

  constructor() {
    effect(() => {
      const slug = this.product();
      if (slug) {
        this.form.controls.productInterest.setValue(slug);
      }
    });
  }

  ngOnInit(): void {
    this.catalog.refresh();
    this.seo.update({
      title: 'Contact & wholesale enquiries',
      description: `Request wholesale prices, samples or private-label information from ${SITE.name}. Our export team replies within one business day.`,
      path: '/contact',
    });
  }

  protected invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.status.set('sending');
    const value = this.form.getRawValue();
    const request: EnquiryRequest = { ...value, productInterest: this.productName(value.productInterest) };
    this.enquiries.submit(request).subscribe({
      next: (res) => {
        this.reference.set(res.reference);
        this.status.set('sent');
        this.form.reset();
      },
      error: () => this.status.set('error'),
    });
  }

  /** Builds a pre-filled e-mail as a fallback when the enquiry API is unavailable. */
  protected mailtoLink(): string {
    const v = this.form.getRawValue();
    const body = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Company: ${v.company}`,
      `Country: ${v.country}`,
      `Phone: ${v.phone}`,
      `Product: ${this.productName(v.productInterest) ?? ''}`,
      `Quantity: ${v.quantity}`,
      '',
      v.message,
    ].join('\n');
    return `mailto:${SITE.email}?subject=${encodeURIComponent('Wholesale enquiry')}&body=${encodeURIComponent(body)}`;
  }

  private productName(slug: string): string | undefined {
    if (!slug) {
      return undefined;
    }
    return this.products().find((p) => p.slug === slug)?.name ?? slug;
  }
}
