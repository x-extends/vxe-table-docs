<template>
  <div>
    <CodeLight path="table/rowDrag/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="trigger" /> 设置触发方式为单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/rowDrag/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="拖拽整行">
          <div>通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="trigger" />='row' 设置触发方式为整行拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
