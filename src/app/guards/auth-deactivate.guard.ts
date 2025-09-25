import { inject } from '@angular/core';
import { CanDeactivateFn, Router } from '@angular/router';

export interface CanComponentDeactivate {
  canDeactivate: () => boolean | Promise<boolean>;
}

export const authDeactivateGuard: CanDeactivateFn<CanComponentDeactivate> = (component, currentRoute, currentState, nextState) => {
  const router = inject(Router);

  if (typeof window !== 'undefined') {
    const username = localStorage.getItem('username');

    if (username && nextState?.url && nextState.url.startsWith('/auth')) {
      router.navigate(['/posts']);
      return false;
    }
  }

  return true;
};