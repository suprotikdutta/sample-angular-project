import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { PostService } from '../../services/post.service';
import * as PostsActions from './posts.action';
import { catchError, EMPTY, map, mergeMap, of, take } from 'rxjs';
import { selectAllPosts } from './posts.selectors';
import { Store } from '@ngrx/store';

@Injectable()
export class PostsEffects {

  private actions$ = inject(Actions);
  private postService = inject(PostService);
  private store = inject(Store);

  //constructor(private actions$: Actions, private postService: PostService) {}

  loadPosts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostsActions.loadPosts),
      mergeMap(() =>
        this.store.select(selectAllPosts).pipe(
          take(1), // get current state once
          mergeMap(posts => {
            if (posts.length > 0) {
              // already have posts, do nothing
              return EMPTY;
            } else {
              // fetch from API
              return this.postService.getPosts().pipe(
                map(posts => PostsActions.loadPostsSuccess({ posts })),
                catchError(error => of(PostsActions.loadPostsFailure({ error: error.message })))
              );
            }
          })
        )
      )
    )
  );


  createPost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostsActions.createPost),
      mergeMap(action =>
        this.postService.createPost(action.post).pipe(
          map(post => PostsActions.loadPosts()), // reload all posts after creating
          catchError(error => of(PostsActions.loadPostsFailure({ error: error.message })))
        )
      )
    )
  );

  updatePost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostsActions.updatePost),
      mergeMap(action =>
        this.postService.updatePost(action.post.id, action.post).pipe(
        )
      )
    )
  );

  deletePost$ = createEffect(() =>
  this.actions$.pipe(
    ofType(PostsActions.deletePost),
    mergeMap(action =>
      this.postService.deletePostById(action.postId).pipe()
    )
  )
);


}
