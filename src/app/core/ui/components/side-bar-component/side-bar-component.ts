import { Component, effect, ElementRef, HostListener, Input, OnDestroy, OnInit, signal, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { NgComponentOutlet } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SIDE_BAR_WIDTH_COLLAPSED } from '../../../shared/constants';

export type SideBarItem = {
  id: string;
  title: string;
  subTitle: string;
  icon: Type<any>; // Optional icon property
  route: string; // Optional route property
  handleClick: () => void; // Optional click handler
}
@Component({
  selector: 'app-side-bar-component',
  imports: [CommonModule, MatIconModule,NgComponentOutlet,MatTooltipModule],
  templateUrl: './side-bar-component.html',
  styleUrl: './side-bar-component.scss'
})
export class SideBarComponent implements OnInit , OnDestroy{
  @Input() sideBarItems!: SideBarItem[];
  selectedItemId = signal<string|null>(null);

  expanded = signal<boolean>(false);



  routerEventSubscription:Subscription | undefined = undefined;

  constructor(private router:Router , private elementRef:ElementRef){
    
  }
  
  ngOnInit(): void {
    // this init the sideBAr by checking the current URL and select the matching item
    const currentUrl = this.router.url;
    const matchingItem = this.sideBarItems.find(item => currentUrl === item.route || currentUrl.startsWith(item.route))
    if (matchingItem) this.selectedItemId.set(matchingItem.id);


    // set the event that will listen to route changes
    this.routerEventSubscription  = this.router.events
      //only successful navigation completions pass through
      .pipe(filter(event => event instanceof NavigationEnd))
      // when naviagtion end successfully and update the selected item
      .subscribe((event:NavigationEnd)=>{
        //urlAfterRedirects is the final URL after Angular has processed all redirects
        const urlAfterRedirects = event.urlAfterRedirects;
        const matchingItem = this.sideBarItems.find(item => urlAfterRedirects === item.route || urlAfterRedirects.startsWith(item.route))
        if (matchingItem) this.selectedItemId.set(matchingItem.id);
        else this.selectedItemId.set(null);
      })
  }

  ngOnDestroy(): void {
    if(this.routerEventSubscription){
      this.routerEventSubscription.unsubscribe();
      this.routerEventSubscription = undefined;
    }
  }

  toggleSideBar() {
    this.expanded.update(value => !value);
  }

  handleSelect(item: SideBarItem) {
    if (item.handleClick) {
      item.handleClick();
    }
    if (this.expanded()) this.expanded.set(false);
  }

  isCurrentSeleted(item: SideBarItem): boolean {
    if (!this.selectedItemId())  return false ;
    return this.selectedItemId() === item.id;
  }

  // sideBar width when collapsed
  readonly sideBarWidthCollapsed = SIDE_BAR_WIDTH_COLLAPSED;
  get halfSideBarWidth(): string {
    return `${parseInt(this.sideBarWidthCollapsed, 10) / 2}px`;
  }

  @HostListener('document:click' , ['$event'])
  closeSideBar(event:MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target) && this.expanded()) {
      this.expanded.set(false);
    }
  }
}
