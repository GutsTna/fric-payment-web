// account.service.mock.ts
getAccounts(): Observable<Account[]> {
  return of([
    {id: "acc_1", type: "current", currency: "XAF", balance: 542300},
    {id: "acc_2", type: "savings", currency: "XAF", balance: 1200000}
  ]).pipe(delay(500)); // Simuler latence réseau
}