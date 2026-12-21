<template>
  <div>
    <CodeLight path="grid/cellTemplate/vxe-upload/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="查看图片/附件">
          <div>通过单元格模板渲染 VxeUpload 组件，实现图片/附件的上传与查看，查看 <ApiLink name="upload" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cellTemplate/vxe-upload/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义 JSX 模板">
          <div>在列配置 <ApiLink name="column" prop="slots" /> 中使用 JSX 方式渲染自定义单元格模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
