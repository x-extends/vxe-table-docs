<template>
  <div>
    <CodeLight path="grid/import/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="导入数据">
          <div>导入数据时需要列字段匹配上，可以在导出时将参数设置为 <ApiLink name="grid" prop="original" /> 源数据导出</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>如果是按需加载，导入功能需要导入 <ApiLink name="select" redirect />,<ApiLink name="button" redirect />,<ApiLink name="upload" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
