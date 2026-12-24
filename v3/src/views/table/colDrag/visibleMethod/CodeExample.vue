<template>
  <div>
    <CodeLight path="table/colDrag/visibleMethod/Demo1">
      <template #tip>
        <!--按钮可视-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragVisibleMethod')">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="visibleMethod" /> 控制拖拽按钮是否允许显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
