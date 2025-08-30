import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://api.mock.afric';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    if (username === 'alice' && password === 'password123') {
      return of({
        token: 'ey.mock.token.' + Math.random().toString(36).substr(2),
        user: { 
          id: 'u_1', 
          name: 'Alice T.', 
          role: 'user' 
        }
      }).pipe(delay(1000));
    } else {
      return throwError(() => new Error('Invalid credentials')).pipe(delay(1000));
    }
  }

  getAccounts(): Observable<any[]> {
    const mockAccounts = [
      { id: "acc_1", type: "current", currency: "XAF", balance: 542300 },
      { id: "acc_2", type: "savings", currency: "XAF", balance: 1200000 }
    ];
    
    return of(mockAccounts).pipe(
      delay(800),
      catchError(error => {
        console.error('API Error:', error);
        return throwError(() => new Error('Failed to load accounts'));
      })
    );
  }

  getTransactions(accountId: string, filters?: any): Observable<any> {
    const mockTransactions = {
      items: [
        { id: "tx_1", date: "2025-07-12T09:22:00Z", amount: -25000, currency: "XAF", description: "Loyer Juillet", status: "posted", type: "debit" },
        { id: "tx_2", date: "2025-07-10T14:11:00Z", amount: 150000, currency: "XAF", description: "Salaire", status: "posted", type: "credit" },
        { id: "tx_3", date: "2025-07-05T10:30:00Z", amount: -15000, currency: "XAF", description: "Supermarket", status: "posted", type: "debit" },
        { id: "tx_4", date: "2025-07-01T08:45:00Z", amount: -5000, currency: "XAF", description: "Transport", status: "posted", type: "debit" }
      ],
      page: 1,
      pageSize: 20,
      total: 4
    };

    return of(mockTransactions).pipe(delay(600));
  }

  initiateTransfer(transferData: any): Observable<any> {
    return of({
      transferId: "tr_" + Math.random().toString(36).substr(2, 9),
      status: "pending",
      estimatedCompletion: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    }).pipe(delay(1200));
  }
}