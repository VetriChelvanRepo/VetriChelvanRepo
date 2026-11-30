import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-faq',
  imports: [RouterLink, Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq implements OnInit {
  private readonly seo = inject(SeoService);

  protected readonly groups = [
    {
      title: 'Product & quality',
      items: [
        { q: 'What does “raw hair” mean?', a: 'Raw hair has never been chemically processed — no acid wash, perming, colouring or silicone coating. It is collected, cleansed gently, sorted and sold in its natural state with cuticles intact and aligned.' },
        { q: 'Is your hair from a single donor?', a: 'Yes. Our raw bulk hair and premium wefts are sorted by donor, so each bundle has a consistent texture, colour and behaviour.' },
        { q: 'Can the hair be coloured or bleached?', a: 'Absolutely. Because it is unprocessed, our hair can be lifted to 613 blonde and dyed any shade by a professional colourist.' },
        { q: 'How long does the hair last?', a: 'With proper care our raw hair typically lasts two to three years, and often longer for wefts that are re-installed carefully.' },
      ],
    },
    {
      title: 'Orders & pricing',
      items: [
        { q: 'What is your minimum order quantity?', a: 'Raw bulk hair starts at 500 g – 1 kg, wefts at 10 bundles and lace pieces at 5 units. Samples are available below MOQ.' },
        { q: 'Do you offer private label services?', a: 'Yes — custom bundle labels, branded boxes, satin bags and hang tags. Minimum quantities apply; ask us for details.' },
        { q: 'How do I get a price list?', a: 'Send us an enquiry with your target products, lengths and approximate monthly volume, and we will respond with our current wholesale price list within one business day.' },
      ],
    },
    {
      title: 'Shipping & payment',
      items: [
        { q: 'Which countries do you ship to?', a: 'We ship worldwide — currently to more than 40 countries across North America, Europe, Africa, the Middle East, Asia and Oceania.' },
        { q: 'How long does delivery take?', a: 'Express couriers (DHL, FedEx, UPS) deliver in 3–7 business days after dispatch. Sea freight is available for large bulk orders.' },
        { q: 'Which payment methods do you accept?', a: 'Bank wire transfer (T/T), letters of credit for large orders, and PayPal or card payments for sample orders.' },
      ],
    },
  ];

  ngOnInit(): void {
    this.seo.update({
      title: 'Frequently asked questions',
      description: 'Answers about raw Indian hair quality, minimum orders, private label, shipping times and payment methods.',
      path: '/faq',
    });
  }
}
