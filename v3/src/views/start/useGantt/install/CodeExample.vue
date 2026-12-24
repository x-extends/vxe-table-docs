<template>
  <div>
    <CodeLight>
      <template #tip>
        <!--全局安装 - 全量导入-->
        <vxe-tip status="primary" :title="$t('app.aside.menu.globalInstall')">
          <div>可以配合 <vxe-link  href="https://webpack.js.org/" target="_blank">webpack</vxe-link> 等打包工具配合使用。</div>
          <div>依赖库： <vxe-link href="https://util.vxeui.com" target="_blank">xe-utils 4.0+</vxe-link>、<vxe-link  href="https://v2.cn.vuejs.org/" target="_blank">vue 2.6+</vxe-link></div>
        </vxe-tip>
      </template>

      <template #use>
        <!--安装甘特图-->
        <vxe-tip status="success" :title="$t('app.compTips.startUseGanttInstallD12')">
          <div>甘特图依赖 <vxe-link  href="https://vxetable.cn" target="_blank">vxe-table v3.24+</vxe-link> 版本。</div>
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
            `">
          </pre-code>
          <pre-code
            language="javascript"
            content="
              // ...
              import VxeUIBase from 'vxe-pc-ui'
              import 'vxe-pc-ui/lib/style.css'

              import VxeUITable from 'vxe-table'
              import 'vxe-table/lib/style.css'

              import VxeUIGantt from 'vxe-gantt'
              import 'vxe-gantt/lib/style.css'
              // ...

              // 打印版本号
              console.log(`UI=${VxeUI.uiVersion} Table=${VxeUI.tableVersion} Gantt=${VxeUI.ganttVersion} Design=${VxeUI.designVersion}`)
              // ...

              Vue.use(VxeUIBase)
              Vue.use(VxeUITable)
              Vue.use(VxeUIGantt)
              //...
            ">
          </pre-code>
        </pre>
        <!--建议版本号-->
        <vxe-tip status="error" :title="$t('app.compTips.startUseGanttInstallD13')">
          <div>检查并修改 package.json 文件，将 <span class="bold red">^</span> 改成 <span class="bold red">~</span>，避免版本自动升级新功能影响旧功能</div>
        </vxe-tip>
        <pre>
          <pre-code
            language="json"
            :content='`
            {
              ...
              "vxe-pc-ui": "^${uiLibVersion}",
              "vxe-table": "^${tableLibVersion}",
              "vxe-gantt": "^${ganttLibVersion}"
              ...
            }
            `'>
          </pre-code>
          改成
          <pre-code
            language="json"
            :content='`
            {
              ...
              "vxe-pc-ui": "~${uiLibVersion}",
              "vxe-table": "~${tableLibVersion}",
              "vxe-gantt": "~${ganttLibVersion}"
              ...
            }
            `'>
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { mapGetters } from 'vuex'

export default Vue.extend({
  computed: {
    ...mapGetters([
      'utilCDNLib',
      'uiCDNLib',
      'tableCDNLib',
      'ganttCDNLib'
    ]),
    uiLibVersion (this: any) {
      return this.uiCDNLib ? this.uiCDNLib.split('@')[1] : ''
    },
    tableLibVersion (this: any) {
      return this.tableCDNLib ? this.tableCDNLib.split('@')[1] : ''
    },
    ganttLibVersion (this: any) {
      return this.ganttCDNLib ? this.ganttCDNLib.split('@')[1] : ''
    }
  }
})
</script>
