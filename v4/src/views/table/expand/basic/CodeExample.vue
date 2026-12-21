<template>
  <div>
    <CodeLight path="table/expand/basic/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础使用">
          <div>通过 column.type='expand' 给列指定为展开类型，配置插槽 content 自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/expand/basic/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="边框">
          <div>通过 <ApiLink name="table" prop="border" /> 为展开行表格添加边框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
