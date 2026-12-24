<template>
  <div>
    <CodeLight path="table/rowResizable/rowResize/Demo1">
      <template #tip>
        <!--拖拽按钮位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowResizableRowResize')">
          <div>当需要多列允许触发行高拖拽时，通过 <ApiLink name="column" prop="row-resize" /> 指定任意列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
