<template>
  <div>
    <CodeLight path="grid/tree/sort/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="使用树深层排序">
          <div>树表格按列排序时，支持对深层树节点进行排序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/sort/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="树结构">
          <div>树结构场景下使用服务端排序，通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="remote" /> 开启</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
