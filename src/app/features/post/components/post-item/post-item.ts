import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Post } from '../../models/post.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-post-item',
  imports: [DatePipe],
  templateUrl: './post-item.html',
  styleUrl: './post-item.scss',
})
export class PostItem {
  @Input() post!: Post;
  @Output() like = new EventEmitter<void>();

  onLike() {
    this.like.emit();
  }
}


