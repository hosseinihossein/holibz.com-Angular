import { CanDeactivateFn } from '@angular/router';
import { DocumentPageSharedService } from './document-page-shared-service';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmOperation, ConfirmOperationDataModel, ConfirmOperationResultModel } from '../../shared/dialogs/confirm-operation/confirm-operation';
import { map } from 'rxjs';

export const unsavedChangesGuard: CanDeactivateFn<unknown> = () => {
  const sharedService = inject(DocumentPageSharedService);
  if (sharedService.saveNeeded()) {
    // Here you CAN use a custom Angular Material modal instead of window.confirm()
    //return window.confirm('You have unsaved changes. Do you really want to leave?');
    const dialog = inject(MatDialog);
    return dialog.open<ConfirmOperation, ConfirmOperationDataModel, ConfirmOperationResultModel>(
      ConfirmOperation, {
      data: {
        operation: "Leave the page without saving changes",
        itemName: "This will discard the recent changes!",
      }
    }).afterClosed().pipe(
      map((result) => {
        if (result?.confirmed) {
          sharedService.elementInfoModelsResource.reload();
          sharedService.saveNeeded.set(false);
          return true;
        }
        return false;
      })
    );
  }
  return true;
};