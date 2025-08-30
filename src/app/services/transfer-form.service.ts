createTransferForm(): FormGroup {
  return this.fb.group({
    fromAccountId: ['', Validators.required],
    toAccountNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    amount: [0, [Validators.required, Validators.min(100), this.sufficientBalanceValidator()]],
    currency: ['XAF', Validators.required],
    note: ['']
  });
}

sufficientBalanceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const amount = control.value;
    const selectedAccount = this.selectedAccount;
    
    if (selectedAccount && amount > selectedAccount.balance) {
      return { insufficientBalance: true };
    }
    return null;
  };
}