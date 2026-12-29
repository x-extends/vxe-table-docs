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
        <!--仅表格安装-->
        <vxe-tip status="success" :title="$t('app.compTips.startUseTableInstallD12')">
          <div>仅可使用表格基础功能，依赖 <vxe-link href="https://github.com/x-extends/vxe-core" target="_blank">core</vxe-link> 核心库，不包含任何 UI 基础组件，不能使用任何高级功能，基础组件可以通过插槽模板方式使用第三方 UI 组件库自行实现。</div>
        </vxe-tip>
        <!--注意-->
        <vxe-tip status="error" :title="$t('app.compTips.startUseTableInstallD13')">
          <div>需要注意 <vxe-link href="https://github.com/x-extends/vxe-core" target="_blank">core</vxe-link> 和 <vxe-link href="https://github.com/x-extends/vxe-pc-ui" target="_blank">vxe-pc-ui</vxe-link> 不能同时安装，vxe-pc-ui 本身已包含 core，两者二选一即可</div>
        </vxe-tip>
        <pre>
          <pre-code
            language="shell"
            :content="`
            npm install ${tableCDNLib} ${coreCDNLib}
            # 或者
            yarn add ${tableCDNLib} ${coreCDNLib}
            # 或者
            pnpm add ${tableCDNLib} ${coreCDNLib}
            `"
>
          </pre-code>
          <pre-code
            language="javascript"
            content="
            // ...
            import VxeUITable from 'vxe-table'
            import 'vxe-table/lib/style.css'
            // ...

            // 打印版本号
            console.log(`UI=${VxeUI.uiVersion} Table=${VxeUI.tableVersion} Gantt=${VxeUI.ganttVersion} Design=${VxeUI.designVersion}`)
            // ...

            createApp(App).use(VxeUITable).mount('#app')
            // ..."
>
          </pre-code>
        </pre>
        <!--TS 类型提示-->
        <vxe-tip status="success" :title="$t('app.compTips.startUseTableInstallD14')">
          <div>当安装纯表格时，如果是 TS 项目，只需要安装 <vxe-link href="https://github.com/x-extends/vxe-pc-ui" target="_blank">vxe-pc-ui</vxe-link> 类型提示，就不需要 <vxe-link href="https://github.com/x-extends/vxe-core" target="_blank">@vxe-ui/core</vxe-link> 了，两者二选一就可以，安装后会自动加载类型提示，本身不会导入任何 UI 组件代码。</div>
        </vxe-tip>
        <pre>
          <pre-code
            language="shell"
            :content="`
            npm install ${uiCDNLib}
            # 或者
            yarn add ${uiCDNLib}
            # 或者
            pnpm add ${uiCDNLib}
            `"
>
          </pre-code>
        </pre>
        <!--建议版本号-->
        <vxe-tip status="error" :title="$t('app.compTips.startUseTableInstallD15')">
          <div>检查并修改 package.json 文件，将 <span class="bold red">^</span> 改成 <span class="bold red">~</span>，避免版本自动升级新功能影响旧功能</div>
        </vxe-tip>
        <pre>
          <pre-code
            language="json"
            :content="`
            {
              ...
              &quot;vxe-table&quot;: &quot;^${tableLibVersion}&quot;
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
              &quot;vxe-table&quot;: &quot;~${tableLibVersion}&quot;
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
const coreCDNLib = computed(() => appStore.coreCDNLib)
// const utilCDNLib = computed(() => appStore.utilCDNLib)
const uiCDNLib = computed(() => appStore.uiCDNLib)
const tableCDNLib = computed(() => appStore.tableCDNLib)
const tableLibVersion = computed(() => appStore.tableCDNLib ? appStore.tableCDNLib.split('@')[1] : '')
</script>
