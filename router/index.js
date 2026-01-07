import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../src/stores/auth';

// views
import Main from '../src/views/main.vue'
import NotFound from '../src/views/notfound.vue'
import EvaluationForm from '../src/views/evaluationform.vue'

// pages
import Profile from '../src/pages/Profile.vue'
import SignUp from '../src/pages/signup.vue'
import SignIn from '../src/pages/signin.vue'

// components
import EvaluatorAssignments from '../src/components/evaluator/evaluatorAssignment.vue'
import TeachersAssignments from '../src/component/teacher/TeachersAssignments.vue'

const routes = [
  {
    path: '/',
    component: Main
  },

  {
    path: '/signin',
    component: SignIn
  },
  {
    path: '/signup',
    component: SignUp
  },

  {
    path: '/profile',
    component: Profile,
    meta: { requiresAuth: true }
  },

  {
    path: '/evaluator',
    component: EvaluatorAssignments,
    meta: { requiresAuth: true }
  },
  {
    path: '/teachers',
    component: TeachersAssignments,
    meta: { requiresAuth: true }
  },

  {
    path: '/evaluator/assignments/:id',
    component: EvaluationForm,
    props: true,
    meta: { requiresAuth: true }
  },

  {
    path: '/reports',
    component: () => import('../src/component/teacher/reports.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/dashboard',
    component: () => import('../src/pages/dashboard.vue'),
    meta: { requiresAuth: true, adminOnly: true }
  },

  {
    path: '/:catchAll(.*)',
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isLogin) {
    return '/signin'
  }

  if (to.meta.adminOnly && auth.role !== 'admin') {
    return '/'
  }
})


export default router