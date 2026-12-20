<template>
  <div>
    <CodeLight path="grid/colDrag/groupCustom/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义列">
          <div>分组列头</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/colDrag/groupCustom/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分组个性化设置">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="immediate" /> 支持个性化分组列的拖拽排序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
