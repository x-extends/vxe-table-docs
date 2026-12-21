<template>
  <div>
    <CodeLight path="grid/filter/transfer/Demo1" preview-path="/resource/docsImg/table_filter_transfer.gif">
      <template #tip>
        <vxe-tip status="primary" title="挂载到 body 中">
          <div>通过 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="transfer" /> 将元素挂载到 body 中，可以实现筛选面板自适应转向</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>筛选面板默认为表格内展示，最大高度无法超出表格，只有设置 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="transfer" /> 后才能超出表格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
