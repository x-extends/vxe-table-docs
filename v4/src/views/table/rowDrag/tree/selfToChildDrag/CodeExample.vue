<template>
  <div>
    <CodeLight path="table/rowDrag/tree/selfToChildDrag/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自己拖拽给自己子级">
          <div>通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="isSelfToChildDrag" /> 启用允许自己拖拽给自己的子级</div>
        </vxe-tip>
        <vxe-tip status="error" title="自己拖拽给自己子级注意事项">
          <div>树拖拽功能仅支持 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
