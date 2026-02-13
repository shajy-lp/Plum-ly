import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as PostsActions from './post.action';
import { PostService } from '../services/post.service';
import { catchError, map, mergeMap, switchMap, of, interval, filter } from 'rxjs';

@Injectable()
export class PostsEffects {
    latestTimestamp = '2025-11-12T08:00:00Z'
    loadPosts$ = createEffect(() =>
        this.actions$.pipe(
            ofType(PostsActions.loadPosts),
            switchMap(({ page, limit }) =>
                this.postService.getFeed(page ?? 1, limit ?? 5).pipe(
                    map(res =>
                        PostsActions.loadPostsSuccess({
                            posts: res.items.map(p => ({ ...p, likedByMe: !!(p as any).likedByMe })),
                            total: res.total,
                            page: page ?? 1
                        })
                    ),
                    catchError(error => of(PostsActions.loadPostsFailure({ error })))
                )
            )
        )
    );

    createPost$ = createEffect(() =>
        this.actions$.pipe(
            ofType(PostsActions.createPost),
            mergeMap(({ caption, imageUrl }) =>
                this.postService.createPost(caption, imageUrl).pipe(
                    map(p => PostsActions.createPostSuccess({ post: { ...p, likedByMe: false } })),
                    catchError(error => of(PostsActions.createPostFailure({ error })))
                )
            )
        )
    );

    likePost$ = createEffect(() =>
        this.actions$.pipe(
            ofType(PostsActions.likePost),
            mergeMap(({ postId }) =>
                this.postService.likePost(postId).pipe(
                    map(res => PostsActions.likePostSuccess({ postId: res.postId, likesCount: res.likesCount })),
                    catchError(error => of(PostsActions.likePostFailure({ postId, error })))
                )
            )
        )
    );

   pollNewPosts$ = createEffect(() =>
  interval(15000).pipe(
    switchMap(() => this.postService.getLatestPostsSince(this.latestTimestamp)),
    filter(newPosts => newPosts && newPosts.length > 0),
    map(newPosts => PostsActions.loadPostsSuccess({
      posts: newPosts,
      page: 1,
      total: newPosts.length  // or however you compute total
    })),
    catchError(error => of(PostsActions.loadPostsFailure({ error })))
  )
);

    constructor(private actions$: Actions, private postService: PostService) { }
}
