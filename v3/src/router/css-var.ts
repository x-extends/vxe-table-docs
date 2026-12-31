import { RouteRecordConfig } from './conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const cssVarRouteConfig: RouteRecordConfig = {
  path: '/cssVar',
  component: PageLayout,
  children: [
    {
      path: 'scrollbar',
      component: RouteLayout,
      children: [
        { path: 'width', name: 'CssScrollBarWidth', component: () => import('@/views/vars/scrollbar/width/CodeExample.vue') },
        { path: 'bgColor', name: 'CssScrollBgColor', component: () => import('@/views/vars/scrollbar/bgColor/CodeExample.vue') }
      ]
    },
    {
      path: 'form',
      component: RouteLayout,
      children: [
        { path: 'valid', name: 'CssVarFormValid', component: () => import('@/views/vars/form/valid/CodeExample.vue') }
      ]
    },
    {
      path: 'table',
      component: RouteLayout,
      children: [
        { path: 'fontSize', name: 'CssVarTableFontSize', component: () => import('@/views/vars/table/fontSize/CodeExample.vue') },
        { path: 'fontColor', name: 'CssVarTableFontColor', component: () => import('@/views/vars/table/fontColor/CodeExample.vue') },
        { path: 'round', name: 'CssVarTableRound', component: () => import('@/views/vars/table/round/CodeExample.vue') },
        { path: 'border', name: 'CssVarTableBorder', component: () => import('@/views/vars/table/border/CodeExample.vue') },
        { path: 'background', name: 'CssVarTableBackground', component: () => import('@/views/vars/table/background/CodeExample.vue') },
        { path: 'stripe', name: 'CssVarTableStripe', component: () => import('@/views/vars/table/stripe/CodeExample.vue') },
        { path: 'rowColHover', name: 'CssVarTableRowColHover', component: () => import('@/views/vars/table/rowColHover/CodeExample.vue') },
        { path: 'rowColCurrent', name: 'CssVarTableRowColCurrent', component: () => import('@/views/vars/table/rowColCurrent/CodeExample.vue') },
        { path: 'rowHeight', name: 'CssVarTableRowHeight', component: () => import('@/views/vars/table/rowHeight/CodeExample.vue') },
        { path: 'scrollbar', name: 'CssVarTableScrollbar', component: () => import('@/views/vars/table/scrollbar/CodeExample.vue') },
        { path: 'valid', name: 'CssVarTableValid', component: () => import('@/views/vars/table/valid/CodeExample.vue') }
      ]
    }
  ]
}
