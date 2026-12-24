<template>
  <div>
    <CodeLight path="table/colDrag/dragMethod/Demo1">
      <template #tip>
        <!--拖拽拦截-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragDragMethod')">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="dragStartMethod" /> 可以自定义处理拖拽开始时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/colDrag/dragMethod/Demo2">
      <template #tip>
        <!--处理拖拽结束时的拖动-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableColDragDragMethodD21')">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="dragEndMethod" /> 可以自定义处理拖拽结束时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
