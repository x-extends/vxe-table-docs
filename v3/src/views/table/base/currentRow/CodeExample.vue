<template>
  <div>
    <CodeLight path="table/base/currentRow/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示高亮行">
          <div>使用 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/currentRow/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="是否允许被选择">
          <div>通过设置 <ApiLink name="table" prop="current-row-config" />.<ApiLink name="table" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
