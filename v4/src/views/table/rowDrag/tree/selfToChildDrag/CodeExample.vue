<template>
  <div>
    <CodeLight path="table/rowDrag/tree/selfToChildDrag/Demo1">
      <template #tip>
        <!--自己拖拽给自己子级-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowDragTreeSelfToChildDrag')">
          <div>通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="isSelfToChildDrag" /> 启用允许自己拖拽给自己的子级</div>
        </vxe-tip>
        <!--自己拖拽给自己子级注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableRowDragTreeSelfToChildDragD12')">
          <div>树拖拽功能仅支持 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
