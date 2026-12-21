<template>
  <div>
    <CodeLight path="table/cellRender/vxe-upload/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="查看图片/附件">
          <div>查看 <ApiLink name="upload" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/cellRender/vxe-upload/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="上传图片">
          <div>通过 <code>cell-render</code> 使用 <ApiLink name="upload" redirect /> 组件渲染图片列表与图片上传</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
