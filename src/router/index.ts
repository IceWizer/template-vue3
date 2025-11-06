import { isUserAdmin, isUserLoggedIn } from '@/auth/utils';
import { createRouter, createWebHistory } from 'vue-router/auto';

const router = createRouter({
  history: createWebHistory(),
})

router.beforeEach((to, from, next) => {
  const loggedIn = isUserLoggedIn();
  const isAdmin = isUserAdmin();

  // Check if route requires authentication
  if (to.meta?.requiresAuth) {
    if (!loggedIn) {
      next({ name: 'login' });
      return;
    }
  }

  // Check if route should redirect logged-in users (e.g., login page)
  if (to.meta?.redirectIfLoggedIn && loggedIn) {
    next({ name: 'dashboard' });
    return;
  }

  // Check if route requires admin access
  if (to.meta?.onlyAdmin) {
    if (!loggedIn) {
      next({ name: 'login' });
      return;
    }
    if (!isAdmin) {
      next({ name: 'dashboard' });
      return;
    }
  }

  // Allow navigation
  next();
})

export default router
