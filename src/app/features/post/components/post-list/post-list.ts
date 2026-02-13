import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import * as PostsSelectors from '../../store/post.selectors';
import * as PostsActions from '../../store/post.action';
import { signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { NewPost } from "../new-post/new-post";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostItem } from "../post-item/post-item";
@Component({
  selector: 'app-post-list',
  imports: [NewPost, CommonModule, FormsModule, PostItem],
  templateUrl: './post-list.html',
  styleUrl: './post-list.scss',
})

export class PostListComponent {
  posts = toSignal(this.store.select(PostsSelectors.selectAllPosts), { initialValue: [] });
  loading = toSignal(this.store.select(PostsSelectors.selectPostsLoading), { initialValue: false });
  page = toSignal(this.store.select(PostsSelectors.selectPostsPage), { initialValue: 1 });

  newPostOpen = signal(false);

  constructor(private store: Store) {
    this.store.dispatch(PostsActions.loadPosts({ page: 1, limit: 5 }));
  }

  onLoadMore() {
    const nextPage = this.page() + 1;
    this.store.dispatch(PostsActions.loadPosts({ page: nextPage, limit: 5 }));
  }

  onToggleNew() {
    this.newPostOpen.update(v => !v);
  }

  onLike(postId: string) {
    this.store.dispatch(PostsActions.likePost({ postId }));
  }
}


