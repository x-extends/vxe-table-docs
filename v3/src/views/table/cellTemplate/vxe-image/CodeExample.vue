<template>
  <div>
    <CodeLight path="table/cellTemplate/vxe-image/Demo1">
      <template #tip>
        <!--VxeImage 图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCellTemplateVxeImage')">
          <div>查看 <ApiLink name="image" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
