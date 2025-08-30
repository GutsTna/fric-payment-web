import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  // Vous pouvez ajouter ici les propriétés et méthodes pour votre composant
  totalBalance = 1742300;
  accounts = [
    {
      id: 'acc_1',
      type: 'Compte Courant',
      balance: 542300,
      currency: 'FCFA'
    },
    {
      id: 'acc_2', 
      type: 'Compte Épargne',
      balance: 1200000,
      currency: 'FCFA'
    }
  ];

  refreshData() {
    console.log('Actualisation des données...');
    // Implémentez ici la logique d'actualisation
  }

  viewTransactions(accountId: string) {
    console.log('Voir les transactions du compte:', accountId);
    // Implémentez ici la navigation vers les transactions
  }

  makeTransfer(accountId: string) {
    console.log('Faire un virement depuis le compte:', accountId);
    // Implémentez ici l'ouverture du formulaire de virement
  }
}