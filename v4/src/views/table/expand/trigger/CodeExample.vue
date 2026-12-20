<template>
  <div>
    <CodeLight path="table/expand/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>默认点击按钮触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/expand/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="点击单元格触发">
          <div>点击单元格触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/expand/trigger/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="点击行触发">
          <div>点击行触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/expand/trigger/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="手动触发">
          <div>手动触发，只能通过函数式调用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
