import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { AccountService } from 'src/app/core/services/account.service';
import { BannerService } from 'src/app/shared/ui/banner/banner.service';
import { AccountDetailsResponse } from 'src/app/core/interfaces/account-data.model';
import {
  AccountSummaryCard,
  mapAccountTotals,
} from 'src/app/shared/utils/account-mapper.util';
import { AccountCardComponent } from 'src/app/components/account-card/account-card.component';
import { BannerComponent } from 'src/app/shared/ui/banner/banner.component';

@Component({
  selector: 'app-account-summary-list',
  templateUrl: './account-summary-list.component.html',
  styleUrls: ['./account-summary-list.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, AccountCardComponent, BannerComponent],
})
export class AccountSummaryListComponent implements OnInit {
  private readonly accountService = inject(AccountService);
  private readonly bannerService = inject(BannerService);

  data!: AccountDetailsResponse;
  cards: AccountSummaryCard[] = [];

  constructor() {}

  ngOnInit() {
    this.getAccountDetails();
  }

  private getAccountDetails(): void {
    this.accountService.getAccountDetails().subscribe({
      next: (response: AccountDetailsResponse) => {
        if (response) {
          this.data = response;
          this.initCards();
        }
      },
      error: (err) => {
        this.bannerService.show(
          'error',
          'Error cargando el resumen de productos.'
        );
        console.error('Error cargando resumen de cuentas', err);
      },
    });
  }

  private initCards(): void {
    this.cards = mapAccountTotals(this.data);
  }

  removeFocus(event: Event): void {
    (event.target as HTMLElement).blur();
  }
}
