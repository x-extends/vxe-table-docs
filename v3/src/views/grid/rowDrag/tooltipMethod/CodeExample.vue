<template>
  <div>
    <CodeLight path="grid/rowDrag/tooltipMethod/Demo1">
      <template #tip>
        <!--自定义提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragTooltipMethod')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="tooltipMethod" /> 自定义拖拽提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowDrag/tooltipMethod/Demo2" preview-path="/resource/docsImg/table_row_drag_template_tip.gif">
      <template #tip>
        <!--自定义提示-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowDragTooltipMethodD21')">
          <div>自定义 <ApiLink name="grid" prop="row-drag-tip" /> 插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
