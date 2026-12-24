<template>
  <div>
    <CodeLight path="grid/rowDrag/tree/manual/Demo1">
      <template #tip>
        <!--手动移动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragTreeManual')">
          <div>通过调用 <ApiLink name="grid" prop="moveRowTo" /> 方法来手动移动行的顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
