<template>
  <div>
    <CodeLight path="grid/cellTemplate/allEdit/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现全部单元格可编辑">
          <div>通过配置实现所有单元格可编辑，适用于需要整体录入的场景</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>适用数据量不超过几千上万行或者列不超过几十上百列的场景，渲染得越多就越卡顿，具体取决于数据量</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cellTemplate/allEdit/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="虚拟滚动">
          <div>虚拟滚动，大数据量使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
