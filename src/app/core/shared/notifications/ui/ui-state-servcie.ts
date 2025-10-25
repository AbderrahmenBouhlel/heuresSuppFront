import { Injectable, signal } from "@angular/core";


type DropdownState = 'closed' | 'opening' | 'open' | 'closing';

@Injectable({ providedIn: 'root' })
export class NotificationUiState{

    public dropdownState = signal<DropdownState>('closed');
    public sideBarState = signal<DropdownState>('closed');
    

    toggleDropdown() {
        // start closing
        if (this.dropdownState() == 'closed'){
            this.openDropdown();
        } else if (this.dropdownState() == 'open'){
            this.closeDropdown();
        }
    }
    openDropdown() {
        this.closeSidebar(); // close sidebar if open
        if (this.dropdownState() == 'open' || this.dropdownState() == 'opening') return; // already open or opening
        this.dropdownState.set('opening');
          setTimeout(() => {
            this.dropdownState.set('open');
        }, 300);
    }

    closeDropdown() {
        if (this.dropdownState() == 'closed' || this.dropdownState() == 'closing') return; // already closed or closing
        this.dropdownState.set('closing');
        setTimeout(() => {
            this.dropdownState.set('closed');
        }, 300);
    }


    closeSidebar() {
        
        if (this.sideBarState() == 'closed' || this.sideBarState() == 'closing') return; // already closed or closing
        console.log('Closing sidebar if open');
        this.sideBarState.set('closing');
        setTimeout(() => {
            this.sideBarState.set('closed');
        }, 500);
    }

    openSidebar() {
        if (this.sideBarState() == 'open' || this.sideBarState() == 'opening') return; // already closed or closing
        this.closeDropdown(); // close sidebar if open
        this.sideBarState.set('opening');
        setTimeout(() => {
            this.sideBarState.set('open');
        }, 500);
    }



    handleSelectNotification():void {
        this.closeSidebar();
        this.closeDropdown();
    }



    shouldShowDropdown():boolean {
        return this.dropdownState() == 'open' || this.dropdownState() == 'opening' || this.dropdownState() == 'closing';
    }
    shouldShowSidebarPanel():boolean {
        return this.sideBarState() == 'open' || this.sideBarState() == 'opening' || this.sideBarState() == 'closing';
    }
}