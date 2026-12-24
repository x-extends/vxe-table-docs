<template>
  <div>
    <CodeLight path="grid/rowDrag/tree/lazy/Demo1" preview-path="/resource/docsImg/table_row_drag_tree_lazy.gif">
      <template #tip>
        <!--懒加载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragTreeLazy')">
          <div>配合懒加载实现任意层级拖拽排序</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridRowDragTreeLazyD12')">
          <div>当启用 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="isToChildDrag" /> 允许拖拽到子节点时，懒加载的行默认需要先展开过后才允许拖拽</div>
          <div>如果需要启用允许拖拽到未被懒加载的节点，可以通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="isAutoLazyLoadToChild" /> 或 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="isAutoExpandToChild" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowDrag/tree/lazy/Demo2" preview-path="/resource/docsImg/table_row_drag_tree_lazy_auto_expand_to_child.gif">
      <template #tip>
        <!--懒加载-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowDragTreeLazyD21')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="isAutoExpandToChild" /> 设置在拖拽到子级时自动展开父级,如果是懒加载行则自动触发加载</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
