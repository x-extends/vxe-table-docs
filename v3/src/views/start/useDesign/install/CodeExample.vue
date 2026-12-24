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

              import VxeUIDesign from 'vxe-design'
              import 'vxe-design/lib/style.css'
              // ...

              // 打印版本号
              console.log(`UI=${VxeUI.uiVersion} Table=${VxeUI.tableVersion} Gantt=${VxeUI.ganttVersion} Design=${VxeUI.designVersion}`)
              // ...

              Vue.use(VxeUIBase)
              Vue.use(VxeUITable)
              Vue.use(VxeUIDesign)
              //...
            ">
          </pre-code>
        </pre>
        <!--建议版本号-->
        <vxe-tip status="error" :title="$t('app.compTips.startUseDesignInstallD13')">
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
              "vxe-design": "^${designLibVersion}"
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
              "vxe-design": "~${designLibVersion}"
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
      'designCDNLib'
    ]),
    uiLibVersion (this: any) {
      return this.uiCDNLib ? this.uiCDNLib.split('@')[1] : ''
    },
    tableLibVersion (this: any) {
      return this.tableCDNLib ? this.tableCDNLib.split('@')[1] : ''
    },
    designLibVersion (this: any) {
      return this.designCDNLib ? this.designCDNLib.split('@')[1] : ''
    }
  }
})
</script>
