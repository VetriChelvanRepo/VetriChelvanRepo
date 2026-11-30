import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from './reveal.directive';

@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.centered]': 'centered()', '[class.light]': 'light()' },
  styles: `
    :host { display: block; max-width: 720px; margin-bottom: clamp(2.5rem, 5vw, 4rem); }
    :host(.centered) { margin-inline: auto; text-align: center; }
    :host(.light) h2 { color: var(--ivory); }
    :host(.light) p { color: rgba(247, 242, 234, 0.72); }
    h2 { margin: 0.75rem 0 1rem; }
    p { margin: 0; }
  `,
  template: `
    <div appReveal>
      <span class="eyebrow">{{ eyebrow() }}</span>
      <h2 class="display-lg">{{ title() }}</h2>
      @if (subtitle()) {
        <p class="lead">{{ subtitle() }}</p>
      }
    </div>
  `,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly centered = input(false);
  readonly light = input(false);
}
