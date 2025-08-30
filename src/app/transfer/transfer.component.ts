import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transfer.component.html',
  styleUrls: ['./transfer.component.scss']
})
export class TransferComponent implements OnInit {
  transferData = {
    fromAccountId: '',
    toAccountNumber: '',
    amount: null as number | null,
    currency: 'XAF',
    note: ''
  };

  accounts: any[] = [];
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';
  showConfirmation = false;

  constructor(
    public router: Router,  // Public pour l'utilisation dans le template
    private apiService: ApiService
  ) {}

  async ngOnInit() {
    await this.loadAccounts();
  }

  async loadAccounts() {
    this.isLoading = true;
    try {
      const accounts = await this.apiService.getAccounts().toPromise();
      this.accounts = accounts || [];
      if (this.accounts.length > 0) {
        this.transferData.fromAccountId = this.accounts[0].id;
      }
    } catch (error) {
      this.errorMessage = 'Erreur lors du chargement des comptes';
    } finally {
      this.isLoading = false;
    }
  }

  getAccountBalance(accountId: string): number {
    const account = this.accounts.find(acc => acc.id === accountId);
    return account ? account.balance : 0;
  }

  getAccountTypeDisplay(accountId: string): string {
    const account = this.accounts.find(acc => acc.id === accountId);
    return account ? (account.type === 'current' ? 'Compte Courant' : 'Compte Épargne') : '';
  }

  validateForm(): boolean {
    if (!this.transferData.fromAccountId) {
      this.errorMessage = 'Veuillez sélectionner un compte source';
      return false;
    }

    if (!this.transferData.toAccountNumber || this.transferData.toAccountNumber.length < 10) {
      this.errorMessage = 'Numéro de compte bénéficiaire invalide';
      return false;
    }

    if (!this.transferData.amount || this.transferData.amount <= 0) {
      this.errorMessage = 'Le montant doit être supérieur à 0';
      return false;
    }

    const balance = this.getAccountBalance(this.transferData.fromAccountId);
    if (this.transferData.amount > balance) {
      this.errorMessage = 'Solde insuffisant';
      return false;
    }

    this.errorMessage = '';
    return true;
  }

  onAmountInput() {
    if (this.transferData.amount && this.transferData.amount < 0) {
      this.transferData.amount = Math.abs(this.transferData.amount);
    }
  }

  showConfirmModal() {
    if (this.validateForm()) {
      this.showConfirmation = true;
    }
  }

  cancelTransfer() {
    this.showConfirmation = false;
  }

  async confirmTransfer() {
    this.isSubmitting = true;
    this.errorMessage = '';

    try {
      const response = await this.apiService.initiateTransfer(this.transferData).toPromise();
      
      this.successMessage = `Virement initié avec succès! Référence: ${response.transferId}`;
      this.showConfirmation = false;
      
      setTimeout(() => {
        this.transferData = {
          fromAccountId: this.accounts[0]?.id || '',
          toAccountNumber: '',
          amount: null,
          currency: 'XAF',
          note: ''
        };
        this.successMessage = '';
      }, 3000);

    } catch (error) {
      this.errorMessage = 'Erreur lors du virement. Veuillez réessayer.';
      this.showConfirmation = false;
    } finally {
      this.isSubmitting = false;
    }
  }

  formatBalance(balance: number): string {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF'
    }).format(balance);
  }
}