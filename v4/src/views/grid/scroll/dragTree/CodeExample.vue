<template>
  <div>
    <CodeLight path="grid/scroll/dragTree/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="拖拽调整树顺序">
          <div>开启虚拟滚动后，通过行拖拽调整树节点的顺序</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>虚拟滚动仅支持 <ApiLink name="grid" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
