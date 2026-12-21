<template>
  <div>
    <CodeLight path="grid/rowResizable/fixed/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="冻结列场景下仍可拖拽调整行高">
          <div>冻结列场景下仍可拖拽调整行高，通过 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="resizable" /> 和 <ApiLink name="column" prop="row-resize" /> 启用行高拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
