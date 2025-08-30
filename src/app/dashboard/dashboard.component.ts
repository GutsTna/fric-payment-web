import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

interface Account {
  id: string;
  type: string;
  currency: string;
  balance: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  accounts: Account[] = [];
  isLoading = true;
  errorMessage = '';
  totalBalance = 0;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  async ngOnInit() {
    await this.loadAccounts();
  }

  async loadAccounts() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const accounts = await this.apiService.getAccounts().toPromise();
      this.accounts = accounts || [];
      this.calculateTotalBalance();
    } catch (error) {
      this.errorMessage = 'Erreur lors du chargement des comptes';
      console.error('Error loading accounts:', error);
    } finally {
      this.isLoading = false;
    }
  }

  calculateTotalBalance() {
    this.totalBalance = this.accounts.reduce((total, account) => total + account.balance, 0);
  }

  getAccountTypeDisplay(type: string): string {
    return type === 'current' ? 'Compte Courant' : 'Compte Épargne';
  }

  formatBalance(balance: number): string {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF'
    }).format(balance);
  }

  viewTransactions(accountId: string) {
    this.router.navigate(['/transactions', accountId]);
  }

  makeTransfer() {
    this.router.navigate(['/transfer']);
  }

  refreshAccounts() {
    this.loadAccounts();
  }
}