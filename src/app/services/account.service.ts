import { Injectable } from '@angular/core';
import { Observable, of, delay, BehaviorSubject } from 'rxjs';
import { Account } from '../models/account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private accountsSubject = new BehaviorSubject<Account[]>([]);
  public accounts$ = this.accountsSubject.asObservable();

  // Données mockées
  private mockAccounts: Account[] = [
    { id: "acc_1", type: "current", currency: "XAF", balance: 542300 },
    { id: "acc_2", type: "savings", currency: "XAF", balance: 1200000 }
  ];

  constructor() {
    // Charger les données mockées à l'initialisation
    this.loadAccounts();
  }

  loadAccounts(): void {
    // Simuler un appel API avec un délai
    of(this.mockAccounts).pipe(
      delay(800) // Simulation de latence réseau
    ).subscribe(accounts => {
      this.accountsSubject.next(accounts);
    });
  }

  // Méthode pour obtenir les comptes (optionnelle)
  getAccounts(): Observable<Account[]> {
    return of(this.mockAccounts).pipe(delay(800));
  }

  // Méthode pour gérer les erreurs
  private handleError(message: string, error: any): Observable<never> {
    console.error(message, error);
    // Ici vous pourriez utiliser un service de notifications
    return throwError(() => new Error(message));
  }
}