import { TestBed } from '@angular/core/testing';

import { AccountService } from './account.service';

describe('AccountService', () => {
  let service: AccountService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccountService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

// account.service.spec.ts
it('should return accounts', fakeAsync(() => {
  let accounts: Account[];
  accountService.getAccounts().subscribe(data => accounts = data);
  tick(800); // Simuler le délai
  expect(accounts.length).toBe(2);
}));
