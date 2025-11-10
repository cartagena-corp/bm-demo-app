import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AccountDetailsResponse } from '../interfaces/account-data.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  private readonly httpClient = inject(HttpClient);

  private accountDataSubject = new BehaviorSubject<AccountDetailsResponse | null>(null);
  accountData$ = this.accountDataSubject.asObservable();

  private url = environment.url;

  getAccountDetails(): Observable<AccountDetailsResponse> {
    if (!this.accountDataSubject.value) {
      this.httpClient
        .get<AccountDetailsResponse>(`${this.url}/account-overview`)
        .pipe(tap((data) => this.accountDataSubject.next(data)))
        .subscribe();
    }
    return this.accountData$ as Observable<AccountDetailsResponse>;
  }

  get currentData(): AccountDetailsResponse | null {
    return this.accountDataSubject.value;
  }
}
