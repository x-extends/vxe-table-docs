<template>
  <div>
    <CodeLight path="grid/cellRender/vxe-upload/Demo1">
      <template #tip>
        <!--VxeUpload 上传-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCellRenderVxeUpload')">
          <div>查看 <ApiLink name="upload" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cellRender/vxe-upload/Demo2">
      <template #tip>
        <!--上传图片-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellRenderVxeUploadD21')">
          <div>通过 <code>cell-render</code> 使用 <ApiLink name="upload" redirect /> 组件渲染图片列表与图片上传</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
