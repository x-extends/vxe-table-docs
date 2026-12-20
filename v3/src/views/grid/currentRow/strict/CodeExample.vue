<template>
  <div>
    <CodeLight path="grid/currentRow/strict/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="可取消">
          <div>通过设置 <ApiLink name="grid" prop="current-row-config" />.<ApiLink name="grid" prop="strict" />=false 允许取消选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
