import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { EnquiryRequest, EnquiryResponse } from './models';

@Injectable({ providedIn: 'root' })
export class EnquiryService {
  private readonly http = inject(HttpClient);

  submit(request: EnquiryRequest): Observable<EnquiryResponse> {
    if (!environment.apiBaseUrl) {
      return throwError(() => new Error('Enquiry API is not configured'));
    }
    return this.http.post<EnquiryResponse>(`${environment.apiBaseUrl}/enquiries`, request);
  }
}
