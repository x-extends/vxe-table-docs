<template>
  <div>
    <CodeLight path="table/cellTemplate/vxe-modal/Demo1">
      <template #tip>
        <!--VxeModal 弹窗-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCellTemplateVxeModal')">
          <div>查看 <ApiLink name="modal" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
