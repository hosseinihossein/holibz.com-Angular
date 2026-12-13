import { CdkDrag, CdkDragDrop, CdkDragPreview, CdkDropList, copyArrayItem, moveItemInArray } from '@angular/cdk/drag-drop';
import { afterRenderEffect, AfterViewInit, Component, computed, DOCUMENT, inject, input, linkedSignal, model, OnInit, output, PLATFORM_ID, signal, viewChild, viewChildren } from '@angular/core';
import { MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatSidenavContainer, MatSidenav, MatSidenavContent } from '@angular/material/sidenav';
import { ElementCard, ElementInfoModel, ElementTypes } from '../element-card/element-card';
import { MatIcon } from '@angular/material/icon';
import { isPlatformBrowser, ViewportScroller } from '@angular/common';
import { MatTooltip } from '@angular/material/tooltip';
import { IdentityService } from '../../identity/identity-service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDelete, ConfirmDeleteDataModel, ConfirmDeleteResultModel } from '../../shared/dialogs/confirm-delete/confirm-delete';
import { ElementService } from '../element-service';
import { catchError, concat, concatMap, delay, finalize, from, map, Observable, of, tap, toArray } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [MatSidenavContainer, MatSidenav, MatSidenavContent, CdkDrag, CdkDropList, MatFabButton,
    ElementCard, MatIcon, CdkDragPreview, MatMiniFabButton, MatTooltip],
  selector: 'app-element-list',
  styleUrl: './element-list.css',
  templateUrl: './element-list.html',
  host: {
    '(window:resize)': 'updateWidth()'
  }
})
export class ElementList implements OnInit, AfterViewInit {
  readonly infoModels = input<ElementInfoModel[]>([]);
  readonly editMode = input(false);
  //readonly parentDocumentId = input.required<string>();
  readonly saveNeeded = model<boolean>(false);

  readonly viewportScroller = inject(ViewportScroller);
  readonly document = inject(DOCUMENT);
  readonly platformId = inject(PLATFORM_ID);
  readonly identitySerice = inject(IdentityService);
  readonly dialog = inject(MatDialog);
  readonly elementService = inject(ElementService);
  readonly activatedRoute = inject(ActivatedRoute);

  private params = toSignal(this.activatedRoute.paramMap);
  readonly parentDocumentId = computed(() => this.params()?.get("docId"));
  readonly templateElementInfoModels = computed<ElementInfoModel[]>(() => {
    if (this.parentDocumentId()) {
      return ElementTypes.map(t => new ElementInfoModel({ type: t, parentDocumentId: this.parentDocumentId()!, ownerId: this.identitySerice.myIdentityInfo.value()?.id }));
    }
    return [];
  });
  readonly sortedElementInfoModels = linkedSignal<ElementInfoModel[]>(() =>
    (this.infoModels().map(e => new ElementInfoModel(e))).sort((a, b) => a.order - b.order)
  );
  readonly sortedHeadings = computed(() =>
    this.sortedElementInfoModels().filter(e => e.type === "h1" || e.type === "h2")
  );

  activeIds = signal<Set<string>>(new Set());
  readonly leftPanelOpen = signal(true);
  readonly rightPanelOpen = signal(true);
  readonly deletedElementIds = signal<string[]>([]);

  readonly elementsList = viewChild("elementsListBox", { read: CdkDropList<ElementInfoModel[]> });
  readonly elementCards = viewChildren(ElementCard);

  constructor() {
    // afterRenderEffect only runs in the browser after the DOM is ready (SSR-safe)
    afterRenderEffect({
      read: (onCleanup) => {
        this.editMode();// only for lock
        const headings = this.sortedHeadings();
        if (!headings.length) return;

        const observer = new IntersectionObserver(
          (entries) => {
            this.activeIds.update((current) => {
              const next = new Set(current);
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  next.add(entry.target.id);
                } else {
                  next.delete(entry.target.id);
                }
              }
              return next;
            });
          },
          {
            // Optional: shrinks the detection zone slightly from the bottom 
            // so items don't activate at the very last pixel of the screen
            rootMargin: '-56px 0px -10% 0px',
            threshold: 0.1
          }
        );

        for (const heading of headings) {
          const htmlElement = this.document.getElementById(heading._id);
          if (htmlElement) {
            observer.observe(htmlElement);
          }
        }

        // Automatically disconnects when headingElements() changes OR component destroys
        onCleanup(() => observer.disconnect());
      }
    });
  }
  ngOnInit(): void {
    this.updateWidth();
  }
  ngAfterViewInit(): void {
    this.viewportScroller.setOffset([0, 56]);//[xOffset, yOffset]
  }

  private updateWidth() {
    if (isPlatformBrowser(this.platformId)) {
      const docWidth = this.document.documentElement.clientWidth;
      if (docWidth < 800) {
        this.leftPanelOpen.set(false);
      }
      if (docWidth < 600) {
        this.rightPanelOpen.set(false);
      }
    }
  }

  drop(event: CdkDragDrop<ElementInfoModel[], ElementInfoModel[], ElementInfoModel>) {
    const updatedList = [...event.container.data];
    //console.log("dropped: " + JSON.stringify(event.item.data));
    if (event.previousContainer === event.container) {
      moveItemInArray(updatedList, event.previousIndex, event.currentIndex);
    }
    else {
      //copyArrayItem(event.previousContainer.data, updatedList, event.previousIndex, event.currentIndex);
      //console.log("current index: " + event.currentIndex);
      updatedList.splice(event.currentIndex, 0, event.item.data);
    }

    //console.log("updatedList in drop: " + JSON.stringify(updatedList));
    // 2. Push the new array reference into your writable signal
    this.sortedElementInfoModels.set(
      updatedList.map((value, index) => {
        if (value._id.startsWith("template-") && !value._id.includes("_")) {
          const cloned = new ElementInfoModel(value);
          cloned.order = index;
          cloned._id = `${cloned._id}_${Date.now()}`;
          //console.log("new added: " + JSON.stringify(cloned));
          return cloned;
        }
        value.order = index;
        //console.log("new changed: " + JSON.stringify(value));
        return value;
      })
    );

    //console.log("new list after drop: " + JSON.stringify(this.sortedElementInfoModels()));

    this.saveNeeded.set(true);
  }

  /*getElementTemplateInfoModel(elmntType: string): ElementInfoModel {
    switch (elmntType) {
      case "code":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, quos officia deserunt accusamus beatae sequi!',
        });
      case "file":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: '/Logo/HoLibz_Logo_Light_Blue_360.webp',
          title: 'Title Of The File',
        });
      case "h1":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Main Heading',
        });
      case "h2":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Sub-Heading',
        });
      case "handdraw":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: '/Logo/HoLibz_Logo_Light_Blue_360.webp',
          title: 'Hand Writing',
        });
      case "img":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: '/Logo/HoLibz_Logo_Light_Blue_360.webp',
          title: 'favicon',
        });
      case "link":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'https://holibz.com',
          title: 'holibz',
        });
      case "p":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
      case "tab":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
      case "table":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
      case "video":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
      case "voice":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
      case "youtube":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
      case "bul-list":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
      case "num-list":
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
      default:
        // replace this with the server response
        return new ElementInfoModel({
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: 'p',
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
        });
    }
  }*/

  getIconIdForElementType(elmntType: string) {
    switch (elmntType) {
      case 'code':
        return 'code_blocks';
      case 'file':
        return 'attach_file';
      case 'h1':
        return 'format_h1';
      case 'h2':
        return 'format_h2';
      case 'handdraw':
        return 'draw';
      case 'img':
        return 'image';
      case 'link':
        return 'open_in_new';
      case 'p':
        return 'notes';
      case 'tab':
        return 'tab';
      case 'table':
        return 'table';
      case 'video':
        return 'smart_display';
      case 'voice':
        return 'graphic_eq';
      case 'youtube':
        return 'smart_display';
      case 'bul-list':
        return 'format_list_bulleted';
      case 'num-list':
        return 'format_list_numbered';
      default:
        return '';
    }
  }
  getNameForElementType(elmntType: string) {
    switch (elmntType) {
      case 'code':
        return 'Code Block';
      case 'file':
        return 'File';
      case 'h1':
        return 'Main-Heading';
      case 'h2':
        return 'Sub-Heading';
      case 'handdraw':
        return 'Hand-Drawing';
      case 'img':
        return 'Image';
      case 'link':
        return 'Link';
      case 'p':
        return 'Paragraph';
      case 'tab':
        return 'Tab';
      case 'table':
        return 'Table';
      case 'video':
        return 'Video';
      case 'voice':
        return 'Voice';
      case 'youtube':
        return 'YouTube';
      case 'bul-list':
        return 'Bulleted List';
      case 'num-list':
        return 'Numbered List';
      default:
        return '';
    }
  }

  goToElement(id: string) {
    this.viewportScroller.scrollToAnchor(id, { behavior: 'smooth' });
  }

  deleteElement(elmntInfo: ElementInfoModel) {
    const elmntName = elmntInfo.title ?? (elmntInfo.value.length > 32 ? elmntInfo.value.substring(0, 32) + "..." : elmntInfo.value);
    this.dialog.open<ConfirmDelete, ConfirmDeleteDataModel, ConfirmDeleteResultModel>(ConfirmDelete, {
      data: {
        itemType: `this ${this.getNameForElementType(elmntInfo.type)}`,
        itemName: elmntName,
      }
    }).afterClosed().subscribe(result => {
      if (result?.confirmed) {
        const updatedList = [...this.sortedElementInfoModels()];

        // 1. edit updatedList
        updatedList.splice(elmntInfo.order, 1);

        // 2. Push the new array reference into your writable signal
        this.sortedElementInfoModels.set(
          updatedList.map((value, index) => {
            value.order = index;
            return value;
          })
        );

        if (!elmntInfo._id.startsWith("template-")) {
          this.deletedElementIds().push(elmntInfo._id);
          this.saveNeeded.set(true);
          //console.log("An element set to be deleted. id: " + elmntInfo._id);
        }
      }
    });
  }
  editElement(elmntInfo: ElementInfoModel) {
    /*const updatedList = [...this.sortedElementInfoModels()];

    // 1. edit
    updatedList.splice(elmntInfo.order, 1, new ElementInfoModel(elmntInfo));

    // 2. Push the new array reference into your writable signal
    this.sortedElementInfoModels.set(updatedList);*/

    this.saveNeeded.set(true);
  }

  saveChanges() {
    const elementInfoModels = this.sortedElementInfoModels();
    let completelySaved = true;

    // 1. upload new elements or new changes
    const saveElements$ = from(elementInfoModels).pipe(
      concatMap(clientInfo => {
        if (clientInfo._id.startsWith("template-")) {
          return this.elementService.submitNewElement(clientInfo).pipe(
            tap(elmntInfo => {
              //clientInfo = new ElementInfoModel(elmntInfo);
              console.log("new element submitted: " + JSON.stringify(elmntInfo));
            }),
            delay(5000),
            catchError(err => {
              completelySaved = false;
              console.error(`Failed to submit new element with ID ${clientInfo._id}:`, err);
              return of(clientInfo);// Keep original in list if save failed
            })
          );
        }

        return this.elementService.getElementInfo(clientInfo._id).pipe(
          concatMap(serverInfo => {
            const changes = serverInfo.getDifferencesOfOther(clientInfo);
            if (changes) {
              return this.elementService.submitElementChanges(changes).pipe(
                map(() => {
                  clientInfo.status = { completed: true };
                  //clientInfo = new ElementInfoModel({ ...clientInfo, status: { completed: true } });
                  console.log("an element changed: " + JSON.stringify(clientInfo));
                  return clientInfo;
                })/*,
                tap(elmntInfo => {
                  clientInfo = new ElementInfoModel(elmntInfo);
                }),*/
              );
            }
            //serverInfo.status = { completed: true };
            //clientInfo = new ElementInfoModel({ ...serverInfo, status: { completed: true } });
            clientInfo.status = { completed: true };
            console.log("an element changed: " + JSON.stringify(clientInfo));
            return of(clientInfo);
          }),
          delay(5000),
          catchError(err => {
            completelySaved = false;
            console.error(`Failed to submit changes for element with ID ${clientInfo._id}:`, err);
            return of(clientInfo);
          })
        );
      }),
      toArray() // Collects all updated/preserved models into a new array
    );

    // 2. delete the specified elements
    const deletedElementIds = this.deletedElementIds();
    const deleteElements$ = from(deletedElementIds).pipe(
      concatMap(id => this.elementService.deleteElement(id).pipe(
        map(() => ({ id, deleted: true })),
        catchError(err => {
          completelySaved = false;
          console.error(`Failed to delete ID ${id}:`, err);
          return of({ id, deleted: false });
        })
      )),
      toArray() // Optional: collects all individual responses into a single array at the end
    );

    // 3. Run saves first, THEN deletions, THEN update signals
    saveElements$.pipe(
      concatMap(updatedModels =>
        deleteElements$.pipe(
          map(deleteResults => ({ updatedModels, deleteResults }))
        )
      )
    ).subscribe(({ updatedModels, deleteResults }) => {
      // Update models signal with the fresh server responses
      //this.sortedElementInfoModels.set(updatedModels.sort((a, b) => a.order - b.order));

      // Only remove IDs from deletedElementIds that actually succeeded on the server
      const failedIds = deleteResults.filter(r => !r.deleted).map(r => r.id);
      this.deletedElementIds.set(failedIds);

      console.log("elements after save: " + JSON.stringify(this.sortedElementInfoModels(), null, 2));

      if (completelySaved) {
        this.saveNeeded.set(false);
      }
    });

  }
  saveChanges1() {
    let completelySaved = true;

    // 1. upload new elements or new changes
    const saveElements$ = from(this.elementCards()).pipe(
      concatMap(elmnt => {
        return elmnt.save().pipe(
          delay(2000),
          tap(res => {
            if (!res) {
              completelySaved = false;
            }
          })
        );
      }),
      //toArray() // Collects all updated/preserved models into a new array
    );

    // 2. delete the specified elements
    const deletedElementIds = this.deletedElementIds();
    const deleteElements$ = from(deletedElementIds).pipe(
      concatMap(id => this.elementService.deleteElement(id).pipe(
        //map(() => ({ id, deleted: true })),
        tap(() => {
          // ✅ APPLY DELETION IMMEDIATELY AFTER THIS DELETE SUCCEEDS
          this.deletedElementIds.update(ids => ids.filter(deletedId => deletedId !== id));
        }),
        catchError(err => {
          completelySaved = false;
          console.error(`Failed to delete ID ${id}:`, err);
          return of(null);//of({ id, deleted: false });
        })
      )),
      //toArray() // Optional: collects all individual responses into a single array at the end
    );

    // 3. Run saves first, THEN deletions, THEN update signals
    concat(saveElements$, deleteElements$).pipe(
      finalize(() => {
        // ✅ Runs once after BOTH saveElements$ and deleteElements$ completely finish
        console.log("elements after save: " + JSON.stringify(this.sortedElementInfoModels(), null, 2));
        if (completelySaved) {
          this.saveNeeded.set(false);
        }
      })
    ).subscribe();
    /*saveElements$.pipe(
      concatMap(() =>
        deleteElements$.pipe(
          map(deleteResults => ({ deleteResults }))
        )
      )
    ).subscribe(({ deleteResults }) => {

      // Only remove IDs from deletedElementIds that actually succeeded on the server
      const failedIds = deleteResults.filter(r => !r.deleted).map(r => r.id);
      this.deletedElementIds.set(failedIds);

      console.log("elements after save: " + JSON.stringify(this.sortedElementInfoModels(), null, 2));

      if (completelySaved) {
        this.saveNeeded.set(false);
      }
    });*/

  }

}

