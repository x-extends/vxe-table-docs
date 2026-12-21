<template>
  <div>
    <CodeLight path="grid/base/header/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="隐藏表头">
          <div>隐藏头部，通过设置 <ApiLink name="column" prop="show-header" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/header/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示/隐藏头部">
          <div>通过动态修改 <ApiLink name="grid" prop="show-header" /> 控制表头的显示或隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
