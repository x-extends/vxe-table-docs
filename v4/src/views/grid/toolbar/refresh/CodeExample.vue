<template>
  <div>
    <CodeLight path="grid/toolbar/refresh/Demo1">
      <template #tip>
        <!--刷新列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridToolbarRefresh')">
          <div>通过 <ApiLink name="grid" prop="toolbar-config" /> 配置工具栏按钮，使用内置 code <code>refresh</code> 刷新列表</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridToolbarRefreshD12')">
          <div>内置 code 功能：refresh 刷新</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
