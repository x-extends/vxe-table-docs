import { RouteRecordConfig } from './conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const globalRouteConfig: RouteRecordConfig = {
  path: '/global',
  component: PageLayout,
  children: [
    {
      path: 'formats',
      component: RouteLayout,
      children: [
        {
          path: 'form',
          component: RouteLayout,
          children: [
            { path: 'api', name: 'GlobalFormatsFormAPI', component: () => import('@/views/global/formats/form/api/CodeExample.vue') },
            { path: 'base', name: 'GlobalFormatsFormBase', component: () => import('@/views/global/formats/form/base/CodeExample.vue') }
          ]
        },
        {
          path: 'table',
          component: RouteLayout,
          children: [
            { path: 'api', name: 'GlobalFormatsTableAPI', component: () => import('@/views/global/formats/table/api/CodeExample.vue') },
            { path: 'base', name: 'GlobalFormatsTableBase', component: () => import('@/views/global/formats/table/base/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'menus',
      component: RouteLayout,
      children: [
        {
          path: 'table',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalMenusTableAPI',
              component: () => import('@/views/global/menus/table/api/CodeExample.vue')
            },
            {
              path: 'base',
              name: 'GlobalMenusTableBase',
              component: () => import('@/views/global/menus/table/base/CodeExample.vue')
            }
          ]
        }
      ]
    },
    {
      path: 'commands',
      component: RouteLayout,
      children: [
        {
          path: 'date-picker',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalCommandsDatePickerAPI',
              component: () => import('@/views/global/commands/date-picker/api/CodeExample.vue')
            },
            {
              path: 'base',
              name: 'GlobalCommandsDatePickerBase',
              component: () => import('@/views/global/commands/date-picker/base/CodeExample.vue')
            }
          ]
        },
        {
          path: 'date-range-picker',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalCommandsDateRangePickerAPI',
              component: () => import('@/views/global/commands/date-range-picker/api/CodeExample.vue')
            },
            {
              path: 'base',
              name: 'GlobalCommandsDateRangePickerBase',
              component: () => import('@/views/global/commands/date-range-picker/base/CodeExample.vue')
            }
          ]
        },
        {
          path: 'table',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalCommandsTableAPI',
              component: () => import('@/views/global/commands/table/api/CodeExample.vue')
            },
            {
              path: 'base',
              name: 'GlobalCommandsTableBase',
              component: () => import('@/views/global/commands/table/base/CodeExample.vue')
            }
          ]
        }
      ]
    },
    {
      path: 'validators',
      component: RouteLayout,
      children: [
        {
          path: 'form',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalValidatorsFormAPI',
              component: () => import('@/views/global/validators/form/api/CodeExample.vue')
            },
            {
              path: 'base',
              name: 'GlobalValidatorsFormBase',
              component: () => import('@/views/global/validators/form/base/CodeExample.vue')
            }
          ]
        },
        {
          path: 'table',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalValidatorsTableAPI',
              component: () => import('@/views/global/validators/table/api/CodeExample.vue')
            },
            {
              path: 'base',
              name: 'GlobalValidatorsTableBase',
              component: () => import('@/views/global/validators/table/base/CodeExample.vue')
            }
          ]
        }
      ]
    },
    {
      path: 'interceptor',
      component: RouteLayout,
      children: [
        {
          path: 'table',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalInterceptorTableAPI',
              component: () => import('@/views/global/interceptor/table/api/CodeExample.vue')
            },
            {
              path: 'base',
              name: 'GlobalInterceptorTableBase',
              component: () => import('@/views/global/interceptor/table/base/CodeExample.vue')
            }
          ]
        }
      ]
    },
    {
      path: 'renderer',
      component: RouteLayout,
      children: [
        {
          path: 'button',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalRendererButtonAPI',
              component: () => import('@/views/global/renderer/button/api/CodeExample.vue')
            },
            {
              path: 'prefix',
              name: 'GlobalRendererButtonPrefix',
              component: () => import('@/views/global/renderer/button/prefix/CodeExample.vue')
            },
            {
              path: 'suffix',
              name: 'GlobalRendererButtonSuffix',
              component: () => import('@/views/global/renderer/button/suffix/CodeExample.vue')
            }
          ]
        },
        {
          path: 'icon-picker',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalRendererIconPickerAPI',
              component: () => import('@/views/global/renderer/icon-picker/api/CodeExample.vue')
            },
            {
              path: 'icon',
              name: 'GlobalRendererIconPickerIcon',
              component: () => import('@/views/global/renderer/icon-picker/icon/CodeExample.vue')
            }
          ]
        },
        {
          path: 'form',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalRendererFormAPI',
              component: () => import('@/views/global/renderer/form/api/CodeExample.vue')
            },
            {
              path: 'item',
              component: RouteLayout,
              children: [
                {
                  path: 'myItemAmount',
                  name: 'GlobalRendererFormItemMyItemAmount',
                  component: () => import('@/views/global/renderer/form/item/myItemAmount/CodeExample.vue')
                },
                {
                  path: 'myItemUpload',
                  name: 'GlobalRendererFormItemMyItemUpload',
                  component: () => import('@/views/global/renderer/form/item/myItemUpload/CodeExample.vue')
                }
              ]
            }
          ]
        },
        {
          path: 'table',
          component: RouteLayout,
          children: [
            {
              path: 'api',
              name: 'GlobalRendererTableAPI',
              component: () => import('@/views/global/renderer/table/api/CodeExample.vue')
            },
            {
              path: 'default',
              component: RouteLayout,
              children: [
                { path: 'reApi', name: 'GlobalRendererTableDefaultReApi', redirect: { name: 'GlobalRendererTableDefaultApi' } },
                { path: 'api', name: 'GlobalRendererTableDefaultApi', component: () => import('@/views/global/renderer/table/default/api/CodeExample.vue') },
                {
                  path: 'myCellLink',
                  name: 'GlobalRendererTableDefaultMyLink',
                  component: () => import('@/views/global/renderer/table/default/myCellLink/CodeExample.vue')
                },
                {
                  path: 'myCellImg',
                  name: 'GlobalRendererTableDefaultMyImg',
                  component: () => import('@/views/global/renderer/table/default/myCellImg/CodeExample.vue')
                },
                {
                  path: 'myCellAmount',
                  name: 'GlobalRendererTableDefaultMyAmount',
                  component: () => import('@/views/global/renderer/table/default/myCellAmount/CodeExample.vue')
                },
                {
                  path: 'myHeaderLink',
                  name: 'GlobalRendererTableDefaultMyHeaderLink',
                  component: () => import('@/views/global/renderer/table/default/myHeaderLink/CodeExample.vue')
                },
                {
                  path: 'myFooterAmount',
                  name: 'GlobalRendererTableDefaultMyFooterAmount',
                  component: () => import('@/views/global/renderer/table/default/myFooterAmount/CodeExample.vue')
                },
                {
                  path: 'myFullAmount',
                  name: 'GlobalRendererTableDefaultMyFullAmount',
                  component: () => import('@/views/global/renderer/table/default/myFullAmount/CodeExample.vue')
                },
                { path: 'myCellStyle', name: 'GlobalRendererTableDefaultMyCellStyle', component: () => import('@/views/global/renderer/table/default/myCellStyle/CodeExample.vue') },
                { path: 'myCellBtn', name: 'GlobalRendererTableDefaultMyCellBtn', component: () => import('@/views/global/renderer/table/default/myCellBtn/CodeExample.vue') }
              ]
            },
            {
              path: 'edit',
              component: RouteLayout,
              children: [
                {
                  path: 'myEditAmount',
                  name: 'GlobalRendererTableEditMyEditAmount',
                  component: () => import('@/views/global/renderer/table/edit/myEditAmount/CodeExample.vue')
                },
                {
                  path: 'myEditPulldown',
                  name: 'GlobalRendererTableEditMyEditPulldown',
                  component: () => import('@/views/global/renderer/table/edit/myEditPulldown/CodeExample.vue')
                },
                { path: 'mixRender', name: 'GlobalRendererTableEditMixRender', component: () => import('@/views/global/renderer/table/edit/mixRender/CodeExample.vue') }
              ]
            },
            {
              path: 'expand',
              component: RouteLayout,
              children: [
                {
                  path: 'myExpandList',
                  name: 'GlobalRendererTableExpandMyExpandList',
                  component: () => import('@/views/global/renderer/table/expand/myExpandList/CodeExample.vue')
                },
                {
                  path: 'myExpandTable',
                  name: 'GlobalRendererTableExpandMyExpandTable',
                  component: () => import('@/views/global/renderer/table/expand/myExpandTable/CodeExample.vue')
                }
              ]
            },
            {
              path: 'toolbar',
              component: RouteLayout,
              children: [
                {
                  path: 'btn',
                  name: 'GlobalRendererTableToolbarBtn',
                  component: () => import('@/views/global/renderer/table/toolbar/button/CodeExample.vue')
                },
                {
                  path: 'tool',
                  name: 'GlobalRendererTableToolbarTool',
                  component: () => import('@/views/global/renderer/table/toolbar/tool/CodeExample.vue')
                }
              ]
            },
            {
              path: 'filter',
              component: RouteLayout,
              children: [
                {
                  path: 'myFilterInput',
                  name: 'GlobalRendererTableFilterMyFilterInput',
                  component: () => import('@/views/global/renderer/table/filter/myFilterInput/CodeExample.vue')
                },
                {
                  path: 'myFilterComplex',
                  name: 'GlobalRendererTableFilterMyFilterComplex',
                  component: () => import('@/views/global/renderer/table/filter/myFilterComplex/CodeExample.vue')
                },
                {
                  path: 'myFilterContent',
                  name: 'GlobalRendererTableFilterMyFilterContent',
                  component: () => import('@/views/global/renderer/table/filter/myFilterContent/CodeExample.vue')
                }
              ]
            },
            {
              path: 'empty',
              component: RouteLayout,
              children: [
                {
                  path: 'myEmptyImg',
                  name: 'GlobalRendererTableMyEmptyImg',
                  component: () => import('@/views/global/renderer/table/empty/myEmptyImg/CodeExample.vue')
                },
                {
                  path: 'myEmptyText',
                  name: 'GlobalRendererTableMyEmptyText',
                  component: () => import('@/views/global/renderer/table/empty/myEmptyText/CodeExample.vue')
                }
              ]
            }
          ]
        },
        {
          path: 'form-design',
          component: RouteLayout,
          children: [
            // {
            //   path: 'api',
            //   name: 'GlobalRendererFormDesignAPI',
            //   component: () => import('@/views/global/renderer/form-design/api/CodeExample.vue')
            // },
            // {
            //   path: 'myform',
            //   component: RouteLayout,
            //   children: [
            //     { path: 'myform1', name: 'GlobalRendererFormDesignMyform1', component: () => import('@/views/global/renderer/form-design/myform1/CodeExample.vue') },
            //     { path: 'myform2', name: 'GlobalRendererFormDesignMyform2', component: () => import('@/views/global/renderer/form-design/myform2/CodeExample.vue') }
            //   ]
            // },
            // {
            //   path: 'widget',
            //   component: RouteLayout,
            //   children: [
            //     {
            //       path: 'myInputWidget',
            //       name: 'GlobalRendererFormDesignWidgetMyInputWidget',
            //       component: () => import('@/views/global/renderer/form-design/widget/myInputWidget/CodeExample.vue')
            //     },
            //     {
            //       path: 'myTextareaWidget',
            //       name: 'GlobalRendererFormDesignWidgetMyTextareaWidget',
            //       component: () => import('@/views/global/renderer/form-design/widget/myTextareaWidget/CodeExample.vue')
            //     },
            //     {
            //       path: 'mySelectWidget',
            //       name: 'GlobalRendererFormDesignWidgetMySelectWidget',
            //       component: () => import('@/views/global/renderer/form-design/widget/mySelectWidget/CodeExample.vue')
            //     },
            //     {
            //       path: 'myDatePickerWidget',
            //       name: 'GlobalRendererFormDesignWidgetMyDatePickerWidget',
            //       component: () => import('@/views/global/renderer/form-design/widget/myDatePickerWidget/CodeExample.vue')
            //     },
            //     {
            //       path: 'myNumberInputWidget',
            //       name: 'GlobalRendererFormDesignWidgetMyNumberInputWidget',
            //       component: () => import('@/views/global/renderer/form-design/widget/myNumberInputWidget/CodeExample.vue')
            //     },
            //     {
            //       path: 'myAmountInputWidget',
            //       name: 'GlobalRendererFormDesignWidgetMyAmountInputWidget',
            //       component: () => import('@/views/global/renderer/form-design/widget/myAmountInputWidget/CodeExample.vue')
            //     },
            //     {
            //       path: 'myUploadFileWidget',
            //       name: 'GlobalRendererFormDesignWidgetMyUploadFileWidget',
            //       component: () => import('@/views/global/renderer/form-design/widget/myUploadFileWidget/CodeExample.vue')
            //     },
            //     {
            //       path: 'myUploadImageWidget',
            //       name: 'GlobalRendererFormDesignWidgetMyUploadImageWidget',
            //       component: () => import('@/views/global/renderer/form-design/widget/myUploadImageWidget/CodeExample.vue')
            //     }
            //   ]
            // }
          ]
        }
      ]
    }
  ]
}
