import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';

interface Transaction {
  id: string;
  date: string;
  amount: number;
  currency: string;
  description: string;
  status: string;
  type: 'credit' | 'debit';
}

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class TransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  isLoading = true;
  errorMessage = '';
  accountId = '';
  searchQuery = '';
  selectedType = 'all';
  sortField = 'date';
  sortDirection = 'desc';

  // Filtres de date
  dateRange = {
    start: '',
    end: ''
  };

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}

  async ngOnInit() {
    this.accountId = this.route.snapshot.paramMap.get('accountId') || '';
    await this.loadTransactions();
  }

  async loadTransactions() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const response = await this.apiService.getTransactions(this.accountId).toPromise();
      this.transactions = response?.items || [];
      this.applyFilters();
    } catch (error) {
      this.errorMessage = 'Erreur lors du chargement des transactions';
      console.error('Error loading transactions:', error);
    } finally {
      this.isLoading = false;
    }
  }

  applyFilters() {
    let filtered = [...this.transactions];

    // Filtre par recherche texte
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(tx => 
        tx.description.toLowerCase().includes(query) ||
        tx.amount.toString().includes(query)
      );
    }

    // Filtre par type
    if (this.selectedType !== 'all') {
      filtered = filtered.filter(tx => tx.type === this.selectedType);
    }

    // Filtre par date
    if (this.dateRange.start) {
      const startDate = new Date(this.dateRange.start);
      filtered = filtered.filter(tx => new Date(tx.date) >= startDate);
    }

    if (this.dateRange.end) {
      const endDate = new Date(this.dateRange.end);
      endDate.setHours(23, 59, 59);
      filtered = filtered.filter(tx => new Date(tx.date) <= endDate);
    }

    // Tri
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (this.sortField) {
        case 'amount':
          aValue = a.amount;
          bValue = b.amount;
          break;
        case 'description':
          aValue = a.description.toLowerCase();
          bValue = b.description.toLowerCase();
          break;
        default:
          aValue = new Date(a.date);
          bValue = new Date(b.date);
      }

      if (this.sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    this.filteredTransactions = filtered;
  }

  onSearchChange() {
    this.applyFilters();
  }

  onFilterChange() {
    this.applyFilters();
  }

  onSort(field: string) {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'desc';
    }
    this.applyFilters();
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('fr-CM', {
      style: 'currency',
      currency: 'XAF'
    }).format(amount);
  }

  getAmountClass(amount: number): string {
    return amount >= 0 ? 'credit' : 'debit';
  }

  clearFilters() {
    this.searchQuery = '';
    this.selectedType = 'all';
    this.dateRange = { start: '', end: '' };
    this.applyFilters();
  }
}