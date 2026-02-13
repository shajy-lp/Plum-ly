import { createAction, props } from '@ngrx/store';
import { Post } from '../models/post.model';

export const loadPosts   = createAction('[Posts] Load Posts', props<{ page?: number; limit?: number }>());
export const loadPostsSuccess = createAction('[Posts] Load Posts Success', props<{ posts: Post[]; total: number; page: number }>());
export const loadPostsFailure = createAction('[Posts] Load Posts Failure', props<{ error: any }>());

export const createPost = createAction('[Posts] Create Post', props<{ caption: string; imageUrl: string }>());
export const createPostSuccess = createAction('[Posts] Create Post Success', props<{ post: Post }>());
export const createPostFailure = createAction('[Posts] Create Post Failure', props<{ error: any }>());

export const likePost = createAction('[Posts] Like Post', props<{ postId: string }>());
export const likePostSuccess = createAction('[Posts] Like Post Success', props<{ postId: string; likesCount: number }>());
export const likePostFailure = createAction('[Posts] Like Post Failure', props<{ postId: string; error: any }>());
