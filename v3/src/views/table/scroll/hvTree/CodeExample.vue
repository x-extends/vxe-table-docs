<template>
  <div>
    <CodeLight path="table/scroll/hvTree/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="树结构">
          <div>同时开启纵向与横向虚拟滚动，支持树结构层级数据</div>
        </vxe-tip>
        <vxe-tip status="error" title="虚拟滚动仅支持 模式">
          <div>虚拟滚动仅支持 <ApiLink name="table" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
