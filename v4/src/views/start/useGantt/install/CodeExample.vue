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
        <!--安装甘特图-->
        <vxe-tip status="success" :title="$t('app.compTips.startUseGanttInstallD12')">
          <div>甘特图依赖 <vxe-link href="https://vxetable.cn" target="_blank">vxe-table v4.22+</vxe-link> 版本。</div>
        </vxe-tip>
        <pre>
          <pre-code
            language="shell"
            :content="`
            npm install ${uiCDNLib} ${tableCDNLib} ${ganttCDNLib}
            # 或者
            yarn add ${uiCDNLib} ${tableCDNLib} ${ganttCDNLib}
            # 或者
            pnpm add ${uiCDNLib} ${tableCDNLib} ${ganttCDNLib}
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

            import VxeUIGantt from 'vxe-gantt'
            import 'vxe-gantt/lib/style.css'
            // ...

            // 打印版本号
            console.log(`UI=${VxeUI.uiVersion} Table=${VxeUI.tableVersion} Gantt=${VxeUI.ganttVersion} Design=${VxeUI.designVersion}`)
            // ...

            createApp(App).use(VxeUIBase).use(VxeUITable).use(VxeUIGantt).mount('#app')
            // ..."
>
          </pre-code>
        </pre>
        <!--建议版本号-->
        <vxe-tip status="error" :title="$t('app.compTips.startUseGanttInstallD13')">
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
              &quot;vxe-gantt&quot;: &quot;^${ganttLibVersion}&quot;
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
              &quot;vxe-gantt&quot;: &quot;~${ganttLibVersion}&quot;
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
const ganttCDNLib = computed(() => appStore.ganttCDNLib)
const uiLibVersion = computed(() => appStore.uiCDNLib ? appStore.uiCDNLib.split('@')[1] : '')
const tableLibVersion = computed(() => appStore.tableCDNLib ? appStore.tableCDNLib.split('@')[1] : '')
const ganttLibVersion = computed(() => appStore.ganttCDNLib ? appStore.ganttCDNLib.split('@')[1] : '')
</script>
