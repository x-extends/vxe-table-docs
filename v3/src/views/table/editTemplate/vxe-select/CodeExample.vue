<template>
  <div>
    <CodeLight path="table/editTemplate/vxe-select/Demo1">
      <template #tip>
        <!--VxeSelect 下拉选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditTemplateVxeSelect')">
          <div>查看 <ApiLink name="select" redirect /> 文档 API，支持流畅的加载大数据量选项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/editTemplate/vxe-select/Demo2">
      <template #tip>
        <!--下拉分组选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditTemplateVxeSelectD21')">
          <div>在 <code>#edit</code> 插槽中使用 <ApiLink name="select" redirect /> 组件实现下拉分组选项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/editTemplate/vxe-select/Demo3">
      <template #tip>
        <!--下拉大数据量选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditTemplateVxeSelectD31')">
          <div>在 <code>#edit</code> 插槽中使用 <ApiLink name="select" redirect /> 组件实现大数据量下拉选项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
