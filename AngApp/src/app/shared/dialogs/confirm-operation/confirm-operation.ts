import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatButton, MatDialogClose, MatIcon],
  selector: 'app-confirm-operation',
  styleUrl: './confirm-operation.css',
  templateUrl: './confirm-operation.html',
})
export class ConfirmOperation {
  readonly data = inject<ConfirmOperationDataModel>(MAT_DIALOG_DATA);
}

export interface ConfirmOperationDataModel {
  operation: string;
  itemType?: string;
  itemName?: string;
}
export interface ConfirmOperationResultModel {
  confirmed: boolean;
}
