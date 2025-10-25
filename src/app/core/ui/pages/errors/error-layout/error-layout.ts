
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-error-layout',
  imports: [CommonModule],
  templateUrl: './error-layout.html',
  styleUrl: './error-layout.scss'
})
export class ErrorLayout {
  @Input() title: string = 'Error';
  @Input() message: string = 'Something went wrong.';
  @Input() imageUrl?: string; // flexible: Lottie, SVG, or image
  @Input() actionLabel: string = 'Go Home';
  @Output() action: EventEmitter<void> = new EventEmitter<void>();
  @Input() primaryStyle: 'blue' | 'red' = 'blue';  // NEW



   // Optional secondary action
  @Input() secondaryActionLabel?: string;
  @Output() secondaryAction: EventEmitter<void> = new EventEmitter<void>();;
  @Input() secondaryStyle: 'gray' | 'blue' | 'red' = 'gray'; // optional




  onAction() {
    this.action.emit();
  }
  onSecondaryAction() {
    this.secondaryAction.emit();
  }

}


