<template>
  <div>
    <CodeLight path="grid/rowDrag/dragMethod/Demo1">
      <template #tip>
        <!--拖拽拦截-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragDragMethod')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="dragStartMethod" /> 可以自定义处理拖拽开始时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowDrag/dragMethod/Demo2" preview-path="/resource/docsImg/table_row_drag_drag_method.gif">
      <template #tip>
        <!--拖拽拦截-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowDragDragMethodD21')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="dragEndMethod" /> 可以自定义处理拖拽结束时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
