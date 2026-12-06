import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import FormLayout from '@/layouts/FormLayout.vue'
import { checkIsLoggedIn } from '@/utils/authHelper'
import { useModalStore } from '@/stores/modalStore'
import PlainLayout from '@/layouts/PlainLayout.vue'
import EditorLayout from '@/layouts/EditorLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      // --- STANDARD ROUTE GROUP ---
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '', // Renders at outscribed.com/
          name: 'Home',
          component: () => import('@/features/global/views/HomeView.vue')
        },
        {
          path: 'timelines', // Renders at outscribed.com/timelines
          name: 'Timelines',
          component: () => import('@/features/global/views/TimelineView.vue'),
          meta: { requiresAuth: true, authContext: 'view_timelines' }
        },
        {
          path: 'profile', // Renders at outscribed.com/profile
          name: 'MyProfile',
          component: () => import('@/features/identity/views/ProfileView.vue'),
          meta: { requiresAuth: true, authContext: 'view_profile' }
        },
        {
          // 🎯 ROUTE A: Matches ONLY when a 26-character alphanumeric ID is provided directly
          // Example: /tale/01KTZD9ME4Q6PR2EEGY5PTR6ES
          path: 'tale/:taleId([A-Z0-9]{26})',
          name: 'TaleDetailById',
          component: () => import('@/features/tales/views/TaleDetailView.vue'),
          props: true
        },
         {
          // Matches: /tale/celesteaurora AND /tale/celesteaurora/01KTZD9M/the-art-of-the-deal
          path: 'tale/:username/:taleId?/:taleTitle?',
          name: 'TaleDetail',
          component: () => import('@/features/tales/views/TaleDetailView.vue'),
          props: true // Automatically forwards params into the component as props
        },
        {
          path: 'tales', // Renders at outscribed.com/tales
          name: 'TaleLists',
          component: () => import('@/features/tales/views/TaleListsView.vue')
        },
        {
          path: 'tales/my/:relationType', 
          name: 'MyTaleLists',
          component: () => import('@/features/tales/views/TaleListsView.vue'),
          meta: { requiresAuth: true, authContext: 'my_tales' }
        },
        {
          path: 'tales/:creatorUsername/:relationType', 
          name: 'UserTaleLists',
          component: () => import('@/features/tales/views/TaleListsView.vue')
        },
        {
          path: 'tale/archives/taleId', 
          name: 'ArchivedTaleDetail',
          component: () => import('@/features/tales/views/TaleDetailView.vue'),
          meta: { requiresAuth: true, authContext: 'archived_tales' }
        },
        {
          path: 'comments', // Renders at outscribed.com/comments
          name: 'CommentLists',
          component: () => import('@/features/engagements/views/CommentListsView.vue')
        },
         {
          path: 'comments/my/:relationType', 
          name: 'MyComments',
          component: () => import('@/features/engagements/views/CommentListsView.vue'),
          meta: { requiresAuth: true, authContext: 'my_comments' }
        },
        {
          path: 'comments/:creatorUsername/:relationType', 
          name: 'UserComments',
          component: () => import('@/features/engagements/views/CommentListsView.vue')
        },
         {
          path: 'comments/editor', 
          name: 'CommentDrafts',
          component: () => import('@/features/engagements/views/CommentDraftsView.vue'),
          meta: { requiresAuth: true, authContext: 'create_comments' }
        },
        {
          path: 'writers', // Renders at outscribed.com/tales
          name: 'WriterLists',
          component: () => import('@/features/authoring/views/WriterListsView.vue')
        },
        {
          path: 'faqs', // Renders at outscribed.com/faqs
          name: 'FaqLists',
          component: () => import('@/features/support/views/FaqListsView.vue')
        },
        {
          path: 'about-us', // Renders at outscribed.com/about-us
          name: 'AboutUs',
          component: () => import('@/features/support/views/AboutUsView.vue')
        },
         {
          path: 'use-cases', // Renders at outscribed.com/use-cases
          name: 'UseCases',
          component: () => import('@/features/support/views/UseCasesView.vue')
        },
         {
          path: 'users/my/:relationType', 
          name: 'MyUsers',
          component: () => import('@/features/identity/views/UserListsView.vue'),
          meta: { requiresAuth: true, authContext: 'my_users' }
        },
        {
          path: 'users/:creatorUsername/:relationType', 
          name: 'UserUsers',
          component: () => import('@/features/identity/views/UserListsView.vue')
        },
        {
          path: 'account/resolution', // Renders at outscribed.com/account/resolution
          name: 'AccountResolution',
          component: () => import('@/features/identity/views/AccountResolutionView.vue'),
          meta: { requiresAuth: true, authContext: 'account_resolution' }
        },
        {
          path: 'country/metrics', // Renders at outscribed.com/country/metrics
          name: 'CountryMetrics',
          component: () => import('@/features/global/views/CountryMetricsView.vue')
        },
        {
          path: 'tags', // Renders at outscribed.com/tags
          name: 'Tags',
          component: () => import('@/features/tales/views/TagListsView.vue')
        },
        {
          path: '/oauth-callback',
          name: 'oauth-callback',
          component: () => import('@/features/authentication/views/OAuthCallbackView.vue')
        },
        {
          path: '/disclaimers',
          name: 'disclaimer',
          component: () => import('@/features/support/views/DisclaimerView.vue')
        },
        {
          path: '/dmca-copyright-policies',
          name: 'copyright',
          component: () => import('@/features/support/views/CopyrightView.vue')
        },
        {
          path: '/privacy-statement',
          name: 'privacy',
          component: () => import('@/features/support/views/PrivacyView.vue')
        },
        {
          path: '/terms-of-use',
          name: 'terms',
          component: () => import('@/features/support/views/TermsOfUseView.vue')
        },
        {
          path: '/writers-structural-guidelines',
          name: 'structural',
          component: () => import('@/features/support/views/StructuralView.vue')
        },
        {
          path: '/writers-liability-guidelines',
          name: 'liability',
          component: () => import('@/features/support/views/LiabilityView.vue')
        },
        {
          path: '/contact-us',
          name: 'contact',
          component: () => import('@/features/support/views/ContactView.vue')
        },
         {
          path: 'categories', // Renders at outscribed.com/categories
          name: 'categories-metrics',
          component: () => import('@/features/global/views/CategoryMetricsView.vue')
        },
         {
          path: 'countries', // Renders at outscribed.com/countries
          name: 'countries-metrics',
          component: () => import('@/features/global/views/CountryMetricsView.vue')
        },
         {
          path: 'prompts', // Renders at outscribed.com/prompts
          name: 'daily-prompts',
          component: () => import('@/features/prompting/views/PromptsView.vue')
        }
      ]
    },
    {
      // --- FORM WORKFLOW ROUTE GROUP ---
      path: '/',
      component: FormLayout,
      children: [
        {
          path: 'register', // Renders at outscribed.com/register
          name: 'register',
          component: () => import('@/features/authentication/views/RegisterView.vue')
        },
        {
          path: 'logout', // Renders at outscribed.com/logout
          name: 'logout',
          component: () => import('@/features/authentication/views/LogoutView.vue')
        },
        {
          path: 'login', // Renders at outscribed.com/login
          name: 'login',
          component: () => import('@/features/authentication/views/LoginView.vue')
        },
        {
          path: 'reset', // Renders at outscribed.com/reset
          name: 'reset-password',
          component: () => import('@/features/authentication/views/ResetView.vue')
        },
         {
          path: 'switch', // Renders at outscribed.com/switch
          name: 'switch-account',
          component: () => import('@/features/authentication/views/SwitchView.vue')
        }
      ]
    },
     {
      // --- PLAIN LAYOUT FOR 404S, REDIRECTS, ETC. ---
      path: '/',
      component: PlainLayout,
      children: [
        {
          path: 'oauth-callback',
          name: 'oauth-callback',
          component: () => import('@/features/authentication/views/OAuthCallbackView.vue')
        }
      ]
    },
     {
      // --- PLAIN LAYOUT FOR 404S, REDIRECTS, ETC. ---
      path: '/:pathMatch(.*)*',
     component: PlainLayout,
      children: [
        {
          path: '',
          name: 'not-found',
          component: () => import('@/features/global/views/NotFoundView.vue')
        }
      ]
    },
     {
      // --- Tale Editor ---
      path: '/',
     component: EditorLayout,
      children: [
        {
          path: 'studio',
          name: 'write-studio',
          component: () => import('@/features/tales/views/TaleDraftsView.vue'),
          meta: { requiresAuth: true, authContext: 'create_tales' }
        }
      ]
    }

  ],

  // Automatically scroll to the top on page navigation
  scrollBehavior(to, from, savedPosition) {
    // 1. If the user clicked the browser Back/Forward buttons, restore their scroll position
    if (savedPosition) {
      return savedPosition;
    }

    // 2. If the URL has a hash anchor (e.g. /tales/123#comments), scroll to that element
    if (to.hash) {
      return { el: to.hash };
    }

    // 3. For standard page navigation (e.g. list -> details), scroll to top left
    return { top: 0, left: 0 };
  }
})

router.onError((error, to) => {
  if (error.message.includes('Failed to fetch dynamically imported module') || 
      error.message.includes('error loading dynamically imported module')) {
    // Force a reload to grab the newest Vite asset hashes
    window.location.href = to.fullPath;
  }
});

router.afterEach(() => {
  if (document.body.style.position === 'fixed') {
    document.body.style.position = '';
    document.body.style.width = '';
  }
});

// src/router/index.ts
router.beforeEach((to, from) => {
  const hasUserHint = checkIsLoggedIn()

  if (to.meta.requiresAuth && !hasUserHint) {
    console.warn(`🔒 [Router]: Intercepted navigation to protected resource.`)
    
    // 🎯 Simply RETURN the target route configuration object directly
    return { 
      name: 'login', 
      query: { 
        returnUrl: to.fullPath,
        context: to.meta.authContext as string
      } 
    }
  }

  

  // 🟢 If authentication passes, returning undefined or true allows navigation to proceed
  return true 
})

router.afterEach(() => {
  const modalStore = useModalStore()
  // Automatically pops/clears active modal stack on route change
  if (modalStore.isOpen) {
    modalStore.pop()
  }
})

export default router