import { Component, EventEmitter, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import * as PostsActions from '../../store/post.action';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-post',
  imports: [CommonModule,FormsModule],
  templateUrl: './new-post.html',
  styleUrl: './new-post.scss',
})
export class NewPost {
  caption = '';
  imageUrl = '';

  @Output() created = new EventEmitter<void>();

  constructor(private store: Store) {}

  onSubmit() {
    this.store.dispatch(PostsActions.createPost({ caption: this.caption, imageUrl: this.imageUrl }));
    this.created.emit();
  }
}