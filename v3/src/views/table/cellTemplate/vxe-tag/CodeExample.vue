<template>
  <div>
    <CodeLight path="table/cellTemplate/vxe-tag/Demo1">
      <template #tip>
        <!--VxeTag 标签-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCellTemplateVxeTag')">
          <div>查看 <ApiLink name="tag" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
