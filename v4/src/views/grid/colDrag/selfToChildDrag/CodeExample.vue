<template>
  <div>
    <CodeLight path="grid/colDrag/selfToChildDrag/Demo1" preview-path="/resource/docsImg/table_col_self_to_child_drag_sort.gif">
      <template #tip>
        <!--自己拖拽给自己子级-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragSelfToChildDrag')">
          <div>通过 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="isSelfToChildDrag" /> 启用允许自己拖拽给自己的子级</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridColDragSelfToChildDragD12')">
          <div>启用后可以在不同表头直接任意拖拽，需要注意所有列必须有 <ApiLink name="column" prop="field" /> 属性</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
