import { Component, inject } from '@angular/core';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-toast',
  template: `
    @if (toast.isVisible()) {
      <div class="toast">
        {{ toast.toastMessage() }}
      </div>
    }
  `,
  styleUrls: ['./toast.scss']
})
export class ToastComponent {
  toast = inject(ToastService);
}