<template>
  <div>
    <CodeLight path="table/cellTemplate/allEdit/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现全部单元格可编辑">
          通过配置实现所有单元格可编辑，适用于需要整体录入的场景
        </vxe-tip>
        <vxe-tip status="error" title="不支持内置校验">
          不支持内置校验，适用数据量不大的特殊场景，渲染量越大就越卡顿
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/cellTemplate/allEdit/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="虚拟滚动">
          虚拟滚动，大数据量使用
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
