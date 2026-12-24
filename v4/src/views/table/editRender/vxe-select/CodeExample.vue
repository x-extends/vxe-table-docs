<template>
  <div>
    <CodeLight path="table/editRender/vxe-select/Demo1">
      <template #tip>
        <!--VxeSelect 下拉选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditRenderVxeSelect')">
          <div>查看 <ApiLink name="select" redirect /> 文档 API，支持流畅的加载大数据量选项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/editRender/vxe-select/Demo2">
      <template #tip>
        <!--分组选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditRenderVxeSelectD21')">
          <div>通过 <ApiLink name="select" redirect /> 组件渲染编辑下拉框，支持分组选项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/editRender/vxe-select/Demo3">
      <template #tip>
        <!--超大量选项列表-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditRenderVxeSelectD31')">
          <div>通过 <ApiLink name="select" redirect /> 组件渲染编辑下拉框，支持超大量选项列表</div>
        </vxe-tip>
        <!--流畅渲染百万级超大量选项列表-->
        <vxe-tip status="success" :title="$t('app.compTips.tableEditRenderVxeSelectD32')">
          <div>支持流畅渲染百万级超大量选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
