<template>
  <div>
    <CodeLight path="grid/sort/tree/Demo1" preview-path="/resource/docsImg/table_sort_tree.gif">
      <template #tip>
        <!--树形排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortTree')">
          <div>通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="isDeep" />=true 设置深层排序，树结构会同时对每个层级的子节点进行排序</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridSortTreeD12')">
          <div>需要注意仅支持 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/sort/tree/Demo2">
      <template #tip>
        <!--树形排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridSortTreeD21')">
          <div>通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="isDeep" />=false 设置只排序第一级节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
