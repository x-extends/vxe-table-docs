<template>
  <div>
    <CodeLight path="table/base/stripe/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="斑马线样式">
          <div>斑马线样式，通过设置 <ApiLink name="table" prop="stripe" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/stripe/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="斑马线样式">
          <div>使用 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="isHover" /> 属性启用 hover 行高亮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
