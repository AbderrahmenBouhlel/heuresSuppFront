import { Component,Input ,Output, EventEmitter,HostListener, input, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { DisplayFormatPipe } from '../../pipes/displayFormat/display-format-pipe';


@Component({
  selector: 'app-dropdown',
  imports: [CommonModule,MatIcon,DisplayFormatPipe],
  templateUrl: './dropdown.html',
  styleUrl: './dropdown.css'
})
export class Dropdown<T> {

  resetSignal = input<number>(0);

  @Input() items: T[] = [];  
  @Input() labelKey: keyof T | string = ''; // Which property to show as label
  @Input() placeholder: string = 'Select';  // Placeholder text
  @Input() containerClass= '';   // Classes for the outer container
  @Input() dropdownClass= '';   // Classes for the outer container
  @Input() itemClass= '';   // Classes for the outer container
  @Input() enabledItems?: T [] ; // List of enabled item ids (assuming items have an 'id' property)
  @Input() canCanceal: boolean = false ; // Show cancel icon to clear selection
  @Input() selected : T | null = null; // Currently selected item
  @Output() selectionChange = new EventEmitter<T>();


  constructor() {}



  open = signal(false);

  toggleDropdown(event: MouseEvent) {
    event.stopPropagation();
    this.open.set(!this.open());
  }

  selectItem(item: T, event: MouseEvent) {
    event.stopPropagation();
    if (this.enabledItems && !this.enabledItems.includes(item)) {
      return; // Item is disabled, do nothing
    }
    this.selectionChange.emit(item);
     this.open.set(false);
  }

  @HostListener('document:click')
  closeDropdown() {
    this.open.set(false);
  }

  getItemLabel(item: T): string {
    if (this.labelKey) {
      return (item as any)[this.labelKey] ?? '';
    }
    if (item === null || item === undefined)  return "All";
    return (item as any).toString();
  }

  get displayLabel(): string {
    if (this.selected) {
      return this.labelKey
        ? (this.selected as any)[this.labelKey]
        : (this.selected as any).toString();
    }
    return this.placeholder;
  }


  public isCurrent(item: T | null): boolean {
    return item && typeof item === 'object' && 'is_current' in item 
        ? !!(item as any).is_current  // convert to true/false
        : false;                      // if not present, return false
  }

  public isCurrentSelected(): boolean {
    if (this.selected){
      return this.isCurrent(this.selected);
    } else {
      return false ;
    }
  }


  public isItemEnabled(item: T): boolean {
    if (!this.enabledItems ) {
      return true; // If no enabledItems provided, all items are enabled
    }
    return this.enabledItems.includes(item);
  }

  
  public isCurrentEnabled(): boolean {
    if (this.selected){
      return this.isItemEnabled(this.selected);
    }else {
      return true ; // if no seleted items and no default value , consider current as enabled
    }
  }


  clearSelection( event: MouseEvent | undefined = undefined) {
    event?.stopPropagation();
    if (!this.selected || !this.canCanceal) {
      return; // Item is disabled, do nothing
    }
    this.selectionChange.emit(null as any);
    this.open.set(false);
  }

}
