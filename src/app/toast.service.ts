import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  toastMessage = signal<string>('');
  isVisible = signal<boolean>(false);

  show(message: string) {
    this.toastMessage.set(message);
    this.isVisible.set(true);

    setTimeout(() => {
      this.isVisible.set(false);
      this.toastMessage.set('');
    }, 1500);
  }

  hide() {
    this.isVisible.set(false);
  }
}