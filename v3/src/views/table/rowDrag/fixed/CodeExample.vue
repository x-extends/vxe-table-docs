<template>
  <div>
    <CodeLight path="table/rowDrag/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowDragFixed')">
          <div>冻结列场景下仍可拖拽调整行顺序，示例通过 <ApiLink name="column" prop="drag-sort" /> 指定可拖拽的列</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/rowDrag/fixed/Demo2">
      <template #tip>
        <!--拖拽按钮冻结在左侧-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableRowDragFixedD21')">
          <div>将拖拽列固定在左侧，拖拽按钮随列一并冻结在左侧</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/rowDrag/fixed/Demo3">
      <template #tip>
        <!--拖拽按钮冻结在右侧-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableRowDragFixedD31')">
          <div>将拖拽列固定在右侧，拖拽按钮随列一并冻结在右侧</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
