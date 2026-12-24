<template>
  <div>
    <CodeLight path="grid/colDrag/tooltipMethod/Demo1">
      <template #tip>
        <!--自定义提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragTooltipMethod')">
          <div>通过 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="tooltipMethod" /> 自定义拖拽提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/colDrag/tooltipMethod/Demo2">
      <template #tip>
        <!--自定义提示-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridColDragTooltipMethodD21')">
          <div>自定义 <ApiLink name="grid" prop="column-drag-tip" /> 插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
