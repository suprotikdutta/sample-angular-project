import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  if (typeof window !== 'undefined') {
    const username = localStorage.getItem('username');
    if (username) {
      return true;
    } else {
      router.navigate(['/auth/login']);
      return false;
    }
  } else {
    return false;
  }
};

export const redirectIfLoggedIn: CanActivateFn = (route, state) => {
  console.log("Inside redirectIfLoggedIn");
  const router = inject(Router);

  if (typeof window !== 'undefined') {
    const username = localStorage.getItem('username');

    if (username) {
      // User is logged in, redirect to posts
      router.navigate(['/posts']);
      return false;
    }
  }

  // User not logged in, allow access to login
  return true;
};
