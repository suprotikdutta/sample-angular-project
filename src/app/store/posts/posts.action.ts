import { createAction, props } from '@ngrx/store';
import { Post } from './posts.model';

export const loadPosts = createAction('[Posts] Load Posts');
export const loadPostsSuccess = createAction('[Posts] Load Posts Success', props<{ posts: Post[] }>());
export const loadPostsFailure = createAction('[Posts] Load Posts Failure', props<{ error: string }>());

export const createPost = createAction('[Posts] Create Post', props<{ post: Post }>());
export const updatePost = createAction('[Posts] Update Post', props<{ post: Post }>());
export const deletePost = createAction('[Posts] Delete Post', props<{ postId: number }>());