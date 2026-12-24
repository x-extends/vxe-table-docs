<template>
  <div>
    <CodeLight>
      <template #tip>
        <!--全局安装 - 全量导入-->
        <vxe-tip status="primary" :title="$t('app.aside.menu.globalInstall')">
          <div>可以配合 <vxe-link href="https://webpack.js.org/" target="_blank">webpack</vxe-link>、<vxe-link href="https://vitejs.dev/" target="_blank">vite</vxe-link> 等打包工具配合使用。</div>
          <div>依赖库： <vxe-link href="https://util.vxeui.com" target="_blank">xe-utils 4.0+</vxe-link>、<vxe-link href="https://cn.vuejs.org/" target="_blank">vue 3.2+</vxe-link></div>
        </vxe-tip>
      </template>

      <template #use>
        <!--安装设计器-->
        <vxe-tip status="success" :title="$t('app.compTips.startUseDesignInstallD12')">
          <div>设计器可以使用内置 UI 基础库，也可以使用第三方 UI 组件库自行实现扩展控件。</div>
        </vxe-tip>
        <pre>
          <pre-code
            language="shell"
            :content="`
            npm install ${uiCDNLib} ${tableCDNLib} ${designCDNLib}
            # 或者
            yarn add ${uiCDNLib} ${tableCDNLib} ${designCDNLib}
            # 或者
            pnpm add ${uiCDNLib} ${tableCDNLib} ${designCDNLib}
            `"
>
          </pre-code>
          <pre-code
            language="javascript"
            content="
            // ...
            import VxeUIBase from 'vxe-pc-ui'
            import 'vxe-pc-ui/es/style.css'

            import VxeUITable from 'vxe-table'
            import 'vxe-table/lib/style.css'

            import VxeUIDesign from 'vxe-design'
            import 'vxe-design/lib/style.css'
            // ...

            // 打印版本号
            console.log(`UI=${VxeUI.uiVersion} Table=${VxeUI.tableVersion} Gantt=${VxeUI.ganttVersion} Design=${VxeUI.designVersion}`)
            // ...

            createApp(App).use(VxeUIBase).use(VxeUITable).use(VxeUIDesign).mount('#app')
            // ..."
>
          </pre-code>
        </pre>
        <!--建议版本号-->
        <vxe-tip status="error" :title="$t('app.compTips.startUseDesignInstallD13')">
          <div>检查并修改 package.json 文件，将 <span class="bold red">^</span> 改成 <span class="bold red">~</span>，避免版本自动升级新功能影响旧功能</div>
        </vxe-tip>
        <pre>
          <pre-code
            language="json"
            :content="`
            {
              ...
              &quot;vxe-pc-ui&quot;: &quot;^${uiLibVersion}&quot;,
              &quot;vxe-table&quot;: &quot;^${tableLibVersion}&quot;,
              &quot;vxe-design&quot;: &quot;^${designLibVersion}&quot;
              ...
            }
            `"
>
          </pre-code>
          改成
          <pre-code
            language="json"
            :content="`
            {
              ...
              &quot;vxe-pc-ui&quot;: &quot;~${uiLibVersion}&quot;,
              &quot;vxe-table&quot;: &quot;~${tableLibVersion}&quot;,
              &quot;vxe-design&quot;: &quot;~${designLibVersion}&quot;
              ...
            }
            `"
>
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useAppStore } from '@/store/app'

const appStore = useAppStore()
// const utilCDNLib = computed(() => appStore.utilCDNLib)
const uiCDNLib = computed(() => appStore.uiCDNLib)
const tableCDNLib = computed(() => appStore.tableCDNLib)
const designCDNLib = computed(() => appStore.designCDNLib)
const uiLibVersion = computed(() => appStore.uiCDNLib ? appStore.uiCDNLib.split('@')[1] : '')
const tableLibVersion = computed(() => appStore.tableCDNLib ? appStore.tableCDNLib.split('@')[1] : '')
const designLibVersion = computed(() => appStore.designCDNLib ? appStore.designCDNLib.split('@')[1] : '')
</script>
