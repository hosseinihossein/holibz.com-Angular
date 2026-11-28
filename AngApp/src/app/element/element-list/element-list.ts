import { CdkDrag, CdkDragDrop, CdkDragPreview, CdkDropList, copyArrayItem, moveItemInArray } from '@angular/cdk/drag-drop';
import { afterRenderEffect, AfterViewInit, Component, computed, DOCUMENT, inject, input, linkedSignal, OnInit, PLATFORM_ID, signal, viewChild } from '@angular/core';
import { MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatSidenavContainer, MatSidenav, MatSidenavContent } from '@angular/material/sidenav';
import { ElementCard, ElementInfoModel, ElementTypes } from '../element-card/element-card';
import { MatIcon } from '@angular/material/icon';
import { isPlatformBrowser, ViewportScroller } from '@angular/common';
import { MatTooltip } from '@angular/material/tooltip';
import { IdentityService } from '../../identity/identity-service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDelete, ConfirmDeleteDataModel, ConfirmDeleteResultModel } from '../../shared/dialogs/confirm-delete/confirm-delete';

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
  readonly dataModels = input<ElementInfoModel[]>([]);
  readonly editMode = input(false);

  readonly viewportScroller = inject(ViewportScroller);
  readonly document = inject(DOCUMENT);
  readonly platformId = inject(PLATFORM_ID);
  readonly identitySerice = inject(IdentityService);
  readonly dialog = inject(MatDialog);

  readonly templateElementInfoModels = ElementTypes.map(t => this.getElementTemplateInfoModel(t));
  readonly sortedElementInfoModels = linkedSignal<ElementInfoModel[]>(() =>
    [...this.dataModels()].sort((a, b) => a.order - b.order)
  );
  readonly sortedHeadings = computed(() =>
    this.sortedElementInfoModels().filter(e => e.type === "h1" || e.type === "h2")
  );

  activeIds = signal<Set<string>>(new Set());
  readonly leftPanelOpen = signal(true);
  readonly rightPanelOpen = signal(true);
  readonly deletedElementIds = signal<string[]>([]);

  readonly elementsList = viewChild("elementsList", { read: CdkDropList });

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
          const htmlElement = this.document.getElementById(heading.id);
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

  drop(event: CdkDragDrop<ElementInfoModel[]>) {
    if (!this.editMode()) return;

    const updatedList = [...event.container.data];
    if (event.previousContainer === event.container) {
      moveItemInArray(updatedList, event.previousIndex, event.currentIndex);
    }
    else {
      copyArrayItem(event.previousContainer.data, updatedList, event.previousIndex, event.currentIndex);
    }

    // 2. Push the new array reference into your writable signal
    this.sortedElementInfoModels.set(
      updatedList.map((value, index) => {
        if (value.id.startsWith("template-") && value.id.indexOf("_") < 0) {
          const cloned = this.cloneElementInfo(value);
          cloned.order = index;
          cloned.id = `${cloned.id}_${Date.now()}`;
          return cloned;
        }
        value.order = index;
        return value;
      })
    );
  }
  cloneElementInfo(elmnt: ElementInfoModel): ElementInfoModel {
    return {
      createdAt: elmnt.createdAt,
      id: elmnt.id,
      lastUpdatedAt: elmnt.lastUpdatedAt,
      order: elmnt.order,
      ownerId: elmnt.ownerId,
      type: elmnt.type,
      value: elmnt.value,
      title: elmnt.title,
    };
  }

  getElementTemplateInfoModel(elmntType: string): ElementInfoModel {
    switch (elmntType) {
      case "code":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, quos officia deserunt accusamus beatae sequi!',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "file":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: '/Logo/HoLibz_Logo_Light_Blue_360.webp',
          title: 'Title Of The File',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "h1":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Main Heading',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "h2":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Sub-Heading',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "handdraw":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: '/Logo/HoLibz_Logo_Light_Blue_360.webp',
          title: 'Hand Writing',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "img":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: '/Logo/HoLibz_Logo_Light_Blue_360.webp',
          title: 'favicon',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "link":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'https://holibz.com',
          title: 'holibz',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "p":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "tab":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "table":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "video":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "voice":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "youtube":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "bul-list":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      case "num-list":
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: elmntType,
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
      default:
        // replace this with the server response
        return {
          id: `template-${elmntType}`,
          ownerId: 'ThirtyTwoCharacterIdOfTheOwner',
          type: 'p',
          value: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas vel error quod similique illo at perspiciatis quos est facere doloremque exercitationem suscipit vitae, ad ex blanditiis accusantium, praesentium magnam aliquam ipsam quaerat. Vero nam ex praesentium perspiciatis molestiae ipsum hic distinctio ipsam saepe neque, aspernatur magni, amet rerum voluptas voluptatibus animi et in enim libero adipisci? Dolor, vero modi. Temporibus magnam nihil, corporis ut harum nesciunt aut corrupti esse cum expedita magni consequatur? Maxime neque similique autem, obcaecati nisi veniam ut libero facere nostrum labore blanditiis, temporibus molestias quod enim ratione possimus iste, nesciunt qui vitae tenetur nobis quibusdam! Laborum?',
          order: 0,
          lastUpdatedAt: new Date(Date.now()),
          createdAt: new Date(Date.now()),
        };
    }
  }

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

        if (!elmntInfo.id.startsWith("template-")) {
          this.deletedElementIds().push(elmntInfo.id);
          console.log("An element set to be deleted. id: " + elmntInfo.id);
        }
      }
    });
  }
  editElement(elmntInfo: ElementInfoModel) {
    const updatedList = [...this.sortedElementInfoModels()];

    // 1. edit
    updatedList.splice(elmntInfo.order, 1, this.cloneElementInfo(elmntInfo));

    // 2. Push the new array reference into your writable signal
    this.sortedElementInfoModels.set(updatedList);
  }

}

