<template>
  <div>
    <CodeLight path="table/colDrag/fixed/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="冻结列">
          <div>冻结列场景下仍可拖拽调整列顺序，左侧固定列位置保持不变</div>
        </vxe-tip>
        <vxe-tip status="error" title="被拖拽">
          <div>冻结列式不允许被拖拽的，需要先取消冻结列后再拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
