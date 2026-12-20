<template>
  <div>
    <CodeLight path="grid/custom/immediate/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实时更新">
          <div>通过设置 <ApiLink name="grid" prop="immediate" /> 开启操作后实时更新</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/immediate/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>弹窗模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
