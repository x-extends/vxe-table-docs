<template>
  <div>
    <CodeLight path="table/toolbar/import/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="导入功能">
          <div>通过 import 启用表格导入功能，导入仅支持部分格式</div>
        </vxe-tip>
        <vxe-tip status="error" title="使用内置功能">
          <div>如果使用内置功能，需要先关联表格，通过调用 connect() 方法与表格进行关联，就可以开启相关的功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
