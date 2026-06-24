import { createRouter, createWebHistory } from 'vue-router'
import SignIn from '@/components/auth/SignIn.vue'
import SignUp from '@/components/auth/SignUp.vue'
import Dashboard from '@/components/pages/Dashboard.vue'
import Profile from '@/components/auth/Profile.vue'

import Navbar from '@/components/includes/Navbar.vue'
import Sidebar from '@/components/includes/Sidebar.vue'
import Footer from '@/components/includes/Footer.vue'
import ControlSidebar from '@/components/includes/ControlSidebar.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'signin',
      component: SignIn,
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignUp,
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      components: {
        navbar: Navbar,
        sidebar: Sidebar,
        footer: Footer,
        control_sidebar: ControlSidebar,
        default: Dashboard,
      },
    },
    {
      path: '/profile',
      name: 'profile',
      components: {
        navbar: Navbar,
        sidebar: Sidebar,
        footer: Footer,
        control_sidebar: ControlSidebar,
        default: Profile,
      },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'signin' },
    },
  ],
})

export default router
