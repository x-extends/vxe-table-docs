<template>
  <div>
    <CodeLight path="table/base/header/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="头部">
          <div>隐藏头部，通过设置 <ApiLink name="column" prop="show-header" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/header/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="头部">
          <div>通过动态修改 <ApiLink name="table" prop="show-header" /> 控制表头的显示或隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
