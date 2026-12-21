<template>
  <div>
    <CodeLight path="table/editRender/vxe-select/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="下拉框">
          <div>查看 <ApiLink name="select" redirect /> 文档 API，支持流畅的加载大数据量选项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/editRender/vxe-select/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分组选项">
          <div>通过 <ApiLink name="select" redirect /> 组件渲染编辑下拉框，支持分组选项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/editRender/vxe-select/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="超大量选项列表">
          <div>通过 <ApiLink name="select" redirect /> 组件渲染编辑下拉框，支持超大量选项列表</div>
        </vxe-tip>
        <vxe-tip status="success" title="流畅渲染百万级超大量选项列表">
          <div>支持流畅渲染百万级超大量选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
