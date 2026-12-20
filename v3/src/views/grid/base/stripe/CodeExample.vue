<template>
  <div>
    <CodeLight path="grid/base/stripe/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="斑马线样式">
          <div>斑马线样式，通过设置 <ApiLink name="grid" prop="stripe" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/stripe/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="斑马线样式">
          <div>使用 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="isHover" /> 属性启用 hover 行高亮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
