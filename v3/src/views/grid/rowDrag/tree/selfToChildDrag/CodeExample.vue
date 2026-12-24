<template>
  <div>
    <CodeLight path="grid/rowDrag/tree/selfToChildDrag/Demo1">
      <template #tip>
        <!--自己拖拽给自己子级-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragTreeSelfToChildDrag')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="isSelfToChildDrag" /> 启用允许自己拖拽给自己的子级</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridRowDragTreeSelfToChildDragD12')">
          <div>树拖拽功能仅支持 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
