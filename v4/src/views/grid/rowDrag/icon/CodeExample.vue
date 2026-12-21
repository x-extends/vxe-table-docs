<template>
  <div>
    <CodeLight path="grid/rowDrag/icon/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义图标">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="icon" />设置自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowDrag/icon/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义插槽模板">
          <div>通过 <code>#rowDragIcon</code> 插槽自定义拖拽按钮模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
