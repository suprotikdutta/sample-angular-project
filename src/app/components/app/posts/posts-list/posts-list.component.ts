import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { loadPosts, deletePost } from '../../../../store/posts/posts.action';
import { selectAllPosts, selectError, selectLoading } from '../../../../store/posts/posts.selectors';

@Component({
  selector: 'app-posts-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './posts-list.component.html',
  styleUrls: ['./posts-list.component.css']
})
export class PostsListComponent implements OnInit {

  private store = inject(Store);

  // Signals
  posts = toSignal(this.store.select(selectAllPosts), { initialValue: [] });
  loading = toSignal(this.store.select(selectLoading), { initialValue: false });
  error = toSignal(this.store.select(selectError), { initialValue: null });

  currentPage = 1;
  itemsPerPage = 5;

  ngOnInit() {
    this.store.dispatch(loadPosts());
  }

  // Pagination
  get paginatedPosts() {
    const postsArray = this.posts();
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return postsArray.slice(start, end);
  }

  get totalPages() {
    return Math.ceil(this.posts().length / this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  delete(id: number) {
    this.store.dispatch(deletePost({ postId: id }));
  }
  
}
