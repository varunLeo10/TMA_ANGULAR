import {
  Input,
  Directive,
  ElementRef,
  Renderer2,
  HostListener,
} from '@angular/core';
import { User } from '../../app/types';
import { clearShowDetailsTimerSubj, usersSubj } from '../UserSubject';

@Directive({
  selector: '[appEditable]',
  standalone: false,
})
export class EditableDirective {
  constructor(private element: ElementRef, private renderer: Renderer2) {}

  @Input({ alias: 'appEditable', required: true }) public editableInput: {
    index: number;
    column: keyof User;
  };

  @HostListener('dblclick', ['$event']) handleEdit(event: MouseEvent) {
    clearShowDetailsTimerSubj.next();
    const htmlEl = this.element.nativeElement as HTMLElement;
    const currentText = htmlEl.textContent.trim();
    const inputElement = this.renderer.createElement(
      'input'
    ) as HTMLInputElement;
    inputElement.value = currentText;
    inputElement.style.width = '80%';
    const handleInputElEvent = (event: FocusEvent | KeyboardEvent) => {
      setTimeout(() => {
        htmlEl.textContent = (event.target as HTMLInputElement).value.trim();
        this.renderer.insertBefore(
          inputElement.parentElement,
          htmlEl,
          inputElement.nextSibling
        );
        this.renderer.removeChild(inputElement.parentElement, inputElement);
        const userList = usersSubj.getValue();
        const user = userList.splice(this.editableInput.index, 1)[0];
        const column = this.editableInput.column;
        if (column in user) {
          (user as any)[column] = (event.target as HTMLInputElement).value;
        }
        userList.splice(this.editableInput.index, 0, user);
        usersSubj.next(userList);
        clearShowDetailsTimerSubj.next();
      }, 700);
      event.stopPropagation();
    };
    inputElement.addEventListener('blur', handleInputElEvent);
    inputElement.addEventListener('keyup', (event) => {
      if (event.key === 'Enter') {
        handleInputElEvent(event);
      }
    });
    inputElement.addEventListener('click', (event) => {
      setTimeout(() => {
        clearShowDetailsTimerSubj.next();
      }, 700);
      event.stopPropagation();
    });
    this.renderer.insertBefore(
      htmlEl.parentElement,
      inputElement,
      htmlEl.nextSibling
    );
    inputElement.focus();
    this.renderer.removeChild(htmlEl.parentElement, htmlEl);
    event.stopPropagation();
  }
}
