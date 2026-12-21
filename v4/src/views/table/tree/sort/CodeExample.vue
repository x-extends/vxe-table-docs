<template>
  <div>
    <CodeLight path="table/tree/sort/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="树结构排序">
          <div>树结构表格支持列头排序，排序后保持树层级结构</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/sort/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="树结构">
          <div>树结构表格结合 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="remote" /> 实现服务端排序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
