<template>
  <div>
    <CodeLight path="grid/base/resizable/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="列宽拖拽调整">
          <div>通过设置 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="resizable" /> 属性启用列宽拖动功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/resizable/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="横向滚动条">
          <div>列宽拖动调整后超出容器宽度时会出现横向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
