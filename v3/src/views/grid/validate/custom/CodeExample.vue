<template>
  <div>
    <CodeLight path="grid/validate/custom/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义校验">
          <div>支持同步/异步自定义方法校验，自定义校验比较灵活，适合用于多字段组合校验。</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>如果是异步时，并发校验的先后顺序是不确定的，不建议使用异步校验</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/validate/custom/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="单元格编辑">
          <div>单元格编辑模式下使用自定义校验方法，支持同步或异步校验</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
