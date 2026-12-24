<template>
  <div>
    <CodeLight path="grid/colDrag/manual/Demo1">
      <template #tip>
        <!--手动移动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragManual')">
          <div>通过调用 <ApiLink name="grid" prop="moveColumnTo" /> 方法来手动移动列的顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
