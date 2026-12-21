<template>
  <div>
    <CodeLight path="table/base/resizable/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="列宽拖动功能">
          <div>通过设置 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="resizable" /> 属性启用列宽拖动功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/resizable/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="横向滚动条">
          <div>列宽拖动调整后超出容器宽度时会出现横向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
