<template>
  <div>
    <CodeLight path="table/colDrag/dragMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="行拖拽拦截">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="dragStartMethod" /> 可以自定义处理拖拽开始时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/colDrag/dragMethod/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="处理拖拽结束时的拖动">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="dragEndMethod" /> 可以自定义处理拖拽结束时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
