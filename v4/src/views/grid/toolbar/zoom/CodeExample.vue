<template>
  <div>
    <CodeLight path="grid/toolbar/zoom/Demo1">
      <template #tip>
        <!--最大化显示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridToolbarZoom')">
          <div>通过 <ApiLink name="grid" prop="toolbar-config" /> 配置工具栏按钮，使用内置 code <code>zoom</code> 最大化表格</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridToolbarZoomD12')">
          <div>内置 code 功能：zoom 最大化</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
