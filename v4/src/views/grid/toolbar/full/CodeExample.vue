<template>
  <div>
    <CodeLight path="grid/toolbar/full/Demo1">
      <template #tip>
        <!--完整功能-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridToolbarFull')">
          <div>配置式表格工具栏、编辑、分页、校验等完整功能示例</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/toolbar/full/Demo2">
      <template #tip>
        <!--自定义功能顺序、按钮样式等-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridToolbarFullD21')">
          <div>通过 <ApiLink name="grid" prop="toolbar-config" /> 自定义工具栏按钮和工具的顺序、图标及样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
