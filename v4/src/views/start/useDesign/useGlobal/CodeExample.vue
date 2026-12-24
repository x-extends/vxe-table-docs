<template>
  <div>
    <CodeLight>
      <template #tip>
        <!--全局安装 - 按需导入-->
        <vxe-tip status="primary" :title="$t('app.aside.menu.lazyUseGlobal')">
          <div>当只用得到部分组件时，只需三步，通过按需加载插件可以去掉未被使用的组件。</div>
        </vxe-tip>
        <!--步骤 1. 插件配置-->
        <vxe-tip status="success" :title="$t('app.compTips.startUseDesignUseGlobalD12')">
          <div>安装按需加载插件，并在构建配置中完成插件配置</div>
        </vxe-tip>
      </template>

      <template #use>
        <div>
          如果您使用了 vite，借助插件 <vxe-link href="https://www.npmjs.com/package/vite-plugin-lazy-import" target="_blank">vite-plugin-lazy-import</vxe-link> 可以实现按需加载模块。
        </div>
        <pre>
          <pre-code class="shell">
            npm install vite-plugin-lazy-import -D
          </pre-code>
          <pre-code class="javascript">
            // 修改文件 vue.config.js

            // ...
            import { lazyImport, VxeResolver } from 'vite-plugin-lazy-import'

            export default defineConfig({
              plugins: [
                // ...,
                lazyImport({
                  resolvers: [
                    VxeResolver({
                      libraryName: 'vxe-design'
                    })
                  ]
                })
                // ...
              ]
            })
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight>
      <template #use>
        <div>
          如果您使用了 webpack，借助插件 <vxe-link href="https://www.npmjs.com/package/babel-plugin-import" target="_blank">babel-plugin-import</vxe-link> 可以实现按需加载模块。
        </div>
        <pre>
          <pre-code class="shell">
            npm install babel-plugin-import
          </pre-code>
          <pre-code class="javascript">
            // 修改文件 babel.config.js

            // ...
            plugins: [
              ['import', { libraryName: 'vxe-design', style: true }, 'vxe-design']
            ]
            // ...
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight>
      <template #tip>
        <!--步骤 2. 全局导入-->
        <vxe-tip status="success" :title="$t('app.compTips.startUseDesignUseGlobalD21')">
          <div>根据需要选择引入就可以实现按需加载模块，减少文件体积，以下是全量的组件及模块安装列表。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.startUseDesignUseGlobalD22')">
          <div>组件按需加载是不带语言包和主题的，需要手动导入语言包和主题变量。</div>
        </vxe-tip>
      </template>

      <template #use>
        <pre>
          <pre-code class="javascript">
            // ...
            import {
              VxeUI,

              VxeFlowDesign,
              VxeFlowView,
              VxeFormDesign,
              VxeFormView,
              VxeListDesign,
              VxeListView,
            } from 'vxe-design'

            // 导入主题变量，也可以重写主题变量
            import 'vxe-design/styles/cssvar.scss'

            function lazyVxeDesign (app) {
              app.use(VxeFlowDesign)
              app.use(VxeFlowView)
              app.use(VxeFormDesign)
              app.use(VxeFormView)
              app.use(VxeListDesign)
              app.use(VxeListView)
            }

            createApp(App)。use(lazyVxeDesign).mount('#app')
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight>
      <template #tip>
        <!--步骤 3. 开始使用-->
        <vxe-tip status="success" :title="$t('app.compTips.startUseDesignUseGlobalD31')">
          <div>由于是全局安装，直接就可以使用</div>
        </vxe-tip>
      </template>

      <template #use>
        <pre>
          <pre-code class="html">
            {{ decodeURIComponent('%0A%3Ctemplate%3E%0A%20%20%3Cdiv%3E%0A%20%20%20%20%3Cvxe-table%20%3Adata%3D%22tableData%22%3E%0A%20%20%20%20%20%20%3Cvxe-column%20type%3D%22seq%22%20width%3D%2260%22%3E%3C%2Fvxe-column%3E%0A%20%20%20%20%20%20%3Cvxe-column%20field%3D%22name%22%20title%3D%22Name%22%3E%3C%2Fvxe-column%3E%0A%20%20%20%20%20%20%3Cvxe-column%20field%3D%22sex%22%20title%3D%22Sex%22%3E%3C%2Fvxe-column%3E%0A%20%20%20%20%20%20%3Cvxe-column%20field%3D%22age%22%20title%3D%22Age%22%3E%3C%2Fvxe-column%3E%0A%20%20%20%20%3C%2Fvxe-table%3E%0A%20%20%3C%2Fdiv%3E%0A%3C%2Ftemplate%3E%0A') }}
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
