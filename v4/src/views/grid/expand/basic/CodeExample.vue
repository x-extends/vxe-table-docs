<template>
  <div>
    <CodeLight path="grid/expand/basic/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础使用">
          <div>通过 <ApiLink name="column" prop="type" />='expand' 给列指定为展开类型，配置插槽 content 自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/basic/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="边框">
          <div>开启表格边框，展示带边框的展开行效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
