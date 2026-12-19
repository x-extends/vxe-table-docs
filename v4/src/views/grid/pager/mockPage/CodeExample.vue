<template>
  <div>
    <CodeLight path="grid/pager/mockPage/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现前端分页">
          <div>通过设置 <ApiLink name="grid" prop="pager-config" /> 开启表格分页</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>如果是按需加载，分页功能需要导入 <ApiLink name="pager" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
