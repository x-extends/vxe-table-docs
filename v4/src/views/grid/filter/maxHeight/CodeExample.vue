<template>
  <div>
    <CodeLight path="grid/filter/maxHeight/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="最大高度">
          <div>通过 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="maxHeight" /> 设置筛选面板的最大高度，默认不超过表格高度</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>筛选面板默认为表格内展示，最大高度无法超出表格，即使设置 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="maxHeight" /> 也不支持超出表格显示。</div>
          <div>如果是 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="transfer" /> 布局，筛选面板高度可以超出表格，从而实现更大的筛选面板展示方式。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
