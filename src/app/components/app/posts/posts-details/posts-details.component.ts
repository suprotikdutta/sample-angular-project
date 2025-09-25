// posts-details.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { selectPostById } from '../../../../store/posts/posts.selectors';
import { loadPosts, updatePost } from '../../../../store/posts/posts.action';

@Component({
  selector: 'app-posts-details',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './posts-details.component.html',
  styleUrls: ['./posts-details.component.css']
})
export class PostsDetailsComponent implements OnInit {
  private store = inject(Store);
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  postForm: FormGroup;
  post: any;
  mode: 'create' | 'edit' | 'view' = 'create';

  constructor() {

    this.postForm = this.fb.group({
      title: ['', Validators.required],
      body: ['', Validators.required]
    });

    const url = this.router.url;
    this.mode = url.includes('edit') ? 'edit' : url.includes('view') ? 'view' : 'create';

    if (this.mode !== 'create') {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.post = toSignal(this.store.select(selectPostById(id)), { initialValue: null });
      this.store.select(selectPostById(id)).subscribe(post => {
        if (post) {
          this.postForm.patchValue(post);
          if (this.mode === 'view') this.postForm.disable();
        } else {
          this.store.dispatch(loadPosts());
        }
      });
    }

  }

  ngOnInit(): void {

  }

  save() {
    if (this.postForm.invalid) return;
    const currentPost = this.post();
    if (this.mode === 'edit' && this.postForm.value && this.post()) {
      this.store.dispatch(updatePost({
        post: {
          id: currentPost.id,
          title: this.postForm.get('title')?.value,
          body: this.postForm.get('body')?.value || 'Default body',
          userId: currentPost.userId
        }
      }));
    }
    this.router.navigate(['/posts']);
  }
}
