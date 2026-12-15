import { httpResource } from '@angular/common/http';
import { inject, linkedSignal, output, Service, signal } from '@angular/core';
import { ElementInfoModel } from '../../element/element-card/element-card';
import { ElementService } from '../../element/element-service';

@Service()
export class DocumentPageSharedService {
    readonly elementService = inject(ElementService);

    readonly docId = signal<string | null | undefined>(null);
    readonly isMine = signal<boolean | undefined>(false);
    readonly editMode = signal(false);
    readonly saveNeeded = signal(false);

    readonly overallStatus = linkedSignal<'waiting' | 'saved' | null>(() => {
        if (!this.editMode()) return null;
        if (this.saveNeeded()) return null;
        return 'saved';
    });

    readonly saveChanges = signal(false);
    readonly cancelChanges = signal(false);

    readonly elementInfoModelsResource = httpResource<ElementInfoModel[]>(() =>
        this.docId() ?
            this.elementService.GetElementInfoModelsOfDoc_Url + this.docId() :
            undefined
    );

    constructor() { }

    reset() {
        this.docId.set(null);
        this.isMine.set(false);
        this.editMode.set(false);
        this.saveNeeded.set(false);
        this.saveChanges.set(false);
        this.cancelChanges.set(false);
    }
}
