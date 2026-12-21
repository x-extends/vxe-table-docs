<template>
  <div>
    <CodeLight path="table/colResizable/group/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="分组表头列宽拖动">
          <div>通过 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="resizable" /> 启用列宽拖动后，分组表头也支持拖动调整列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/colResizable/group/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="左右冻结列的分组表头拖动">
          <div>同时设置左右冻结列与分组表头时，分组表头同样支持拖动调整列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
