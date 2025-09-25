import { createReducer, on } from '@ngrx/store';
import * as PostsActions from './posts.action';
import { Post } from './posts.model';

export interface PostsState {
  posts: Post[];
  loading: boolean;
  error: string | null;
}

export const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null
};

export const postsReducer = createReducer(
  initialState,
  on(PostsActions.loadPosts, state => ({ ...state, loading: true })),
  on(PostsActions.loadPostsSuccess, (state, { posts }) => ({ ...state, posts, loading: false })),
  on(PostsActions.loadPostsFailure, (state, { error }) => ({ ...state, error, loading: false })),
  on(PostsActions.createPost, (state, { post }) => ({ ...state, posts: [...state.posts, post] })),
  on(PostsActions.updatePost, (state, { post }) => ({
    ...state,
    posts: state.posts.map(p => p.id === post.id ? post : p)
  })),
  on(PostsActions.deletePost, (state, { postId }) => ({
    ...state,
    posts: state.posts.filter(p => p.id !== postId)
  }))
);