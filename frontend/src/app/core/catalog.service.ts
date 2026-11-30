import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { catchError, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { CATALOG } from './catalog.data';
import { Product } from './models';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private requested = false;

  readonly products = signal<Product[]>(CATALOG);
  readonly featured = computed(() => this.products().filter((p) => p.featured));

  /** Refreshes the catalogue from the API in the browser; keeps bundled data if the API is unavailable. */
  refresh(): void {
    if (this.requested || !this.isBrowser || !environment.apiBaseUrl) {
      return;
    }
    this.requested = true;
    this.http
      .get<Product[]>(`${environment.apiBaseUrl}/products`)
      .pipe(catchError(() => of(null)))
      .subscribe((list) => {
        if (Array.isArray(list) && list.length > 0) {
          this.products.set(list);
        }
      });
  }
}
