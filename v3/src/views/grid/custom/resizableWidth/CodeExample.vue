<template>
  <div>
    <CodeLight path="grid/custom/resizableWidth/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="列宽拖拽限制">
          <div>通过设置 <ApiLink name="grid" prop="resizable-config" />.<ApiLink name="grid" prop="minWidth" /> 或 <ApiLink name="grid" prop="resizable-config" />.<ApiLink name="grid" prop="maxWidth" /> 来限制到每一列的最小宽和最大宽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/resizableWidth/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="是否允许调整列宽">
          <div>通过列配置 <ApiLink name="column" prop="resizable" /> 单独控制每一列是否允许在个性化面板中调整列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
