<template>
  <div>
    <CodeLight path="table/custom/immediate/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="操作后实时更新">
          <div>通过设置 <ApiLink name="table" prop="immediate" /> 开启操作后实时更新</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/immediate/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>弹窗模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
