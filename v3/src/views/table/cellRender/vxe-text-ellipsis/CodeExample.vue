<template>
  <div>
    <CodeLight path="table/cellRender/vxe-text-ellipsis/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="多行文本溢出省略">
          <div>查看 <ApiLink name="text-ellipsis" redirect /> 文档 API</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>但需要给单元格显示 tooltip 工具提示时，可以通过设置 <ApiLink name="table" prop="tooltip-config" />.<ApiLink name="table" prop="showAll" /> 来开启</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
