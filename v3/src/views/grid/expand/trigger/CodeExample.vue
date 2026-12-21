<template>
  <div>
    <CodeLight path="grid/expand/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>默认通过点击展开列中的图标按钮触发展开行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="点击单元格触发">
          <div>通过 <ApiLink name="grid" prop="expand-config" />.<ApiLink name="grid" prop="trigger" />='cell' 设置点击单元格触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/trigger/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="点击行触发">
          <div>通过 <ApiLink name="grid" prop="expand-config" />.<ApiLink name="grid" prop="trigger" />='row' 设置点击行触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/trigger/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="手动触发">
          <div>通过 <ApiLink name="grid" prop="expand-config" />.<ApiLink name="grid" prop="trigger" />='manual' 设置手动触发，只能通过函数式调用 <ApiLink name="grid" prop="toggleRowExpand" /> 等方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
