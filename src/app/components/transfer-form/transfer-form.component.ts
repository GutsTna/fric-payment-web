import { Component } from '@angular/core';

@Component({
  selector: 'app-transfer-form',
  imports: [],
  templateUrl: './transfer-form.component.html',
  styleUrl: './transfer-form.component.scss'
})
export class TransferFormComponent {

}

// transfer-form.component.ts
transferForm = this.fb.group({
  fromAccountId: ['', Validators.required],
  toAccountNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
  amount: [0, [Validators.required, Validators.min(100)]],
  note: ['']
}, { validators: this.balanceValidator });

openConfirmationModal(): void {
  const dialogRef = this.dialog.open(TransferConfirmationComponent, {
    data: this.transferForm.value
  });

  dialogRef.afterClosed().subscribe(confirmed => {
    if (confirmed) {
      this.submitTransfer();
    }
  });
}

submitTransfer(): void {
  this.isSubmitting = true;
  this.transferService.initiateTransfer(this.transferForm.value).subscribe({
    next: (response) => {
      this.snackBar.open('Virement initié avec succès', 'Fermer', {duration: 3000});
      this.transferForm.reset();
    },
    error: (error) => {
      this.snackBar.open('Erreur lors du virement', 'Fermer', {duration: 3000});
    },
    complete: () => {
      this.isSubmitting = false;
    }
  });
}
