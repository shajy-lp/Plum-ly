import { createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import * as PostsActions from './post.action';
import { Post } from '../models/post.model';

export interface PostsState extends EntityState<Post> {
  loading: boolean;
  error: any | null;
  page: number;
  total: number;
}

export const adapter = createEntityAdapter<Post>({
  selectId: p => p.id,
  sortComparer: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
});

export const initialState: PostsState = adapter.getInitialState({
  loading: false,
  error: null,
  page: 1,
  total: 0
});

export const postsReducer = createReducer(
  initialState,
  on(PostsActions.loadPosts, (state, { page }) => ({ ...state, loading: true, page: page ?? 1 })),
  on(PostsActions.loadPostsSuccess, (state, { posts, total, page }) =>
    adapter.upsertMany(posts, { ...state, loading: false, total, page })),
  on(PostsActions.loadPostsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(PostsActions.createPostSuccess, (state, { post }) =>
    adapter.addOne(post, state)),

  on(PostsActions.likePost, (state, { postId }) => {
    const post = state.entities[postId];
    if (!post) return state;
    const liked = !post.likedByMe;
    const likesCount = liked ? post.likesCount + 1 : Math.max(0, post.likesCount - 1);
    return adapter.updateOne({ id: postId, changes: { likedByMe: liked, likesCount } }, state);
  }),

  on(PostsActions.likePostFailure, (state, { postId }) => {
    const post = state.entities[postId];
    if (!post) return state;
    const liked = !post.likedByMe;
    const likesCount = liked ? post.likesCount + 1 : Math.max(0, post.likesCount - 1);
    return adapter.updateOne({ id: postId, changes: { likedByMe: liked, likesCount } }, state);
  }),

  on(PostsActions.likePostSuccess, (state, { postId, likesCount }) =>
    adapter.updateOne({ id: postId, changes: { likesCount } }, state))
);

export const { selectAll, selectEntities, selectIds } = adapter.getSelectors();
