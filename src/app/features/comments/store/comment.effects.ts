import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as CommentsActions from './comment.actions';
import { HttpClient } from '@angular/common/http';
import { map, mergeMap, catchError, of } from 'rxjs';

@Injectable()
export class CommentsEffects {
  constructor(private actions$: Actions, private http: HttpClient) {}

  loadComments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CommentsActions.loadComments),
      mergeMap(({ postId }) =>
        this.http.get<any[]>(`http://localhost:3000/comments?postId=${postId}`).pipe(
          map(comments => CommentsActions.loadCommentsSuccess({ postId, comments })),
          catchError(error => of(CommentsActions.loadCommentsFailure({ postId, error })))
        )
      )
    )
  );

  addComment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CommentsActions.addComment),
      mergeMap(({ postId, text }) =>
        this.http.post<any>(`http://localhost:3000/comments`, { postId, text, createdAt: new Date().toISOString(), authorId: 'u1' }).pipe(
          map(comment => CommentsActions.addCommentSuccess({ comment })),
          catchError(error => of(CommentsActions.addCommentFailure({ error })))
        )
      )
    )
  );
}
