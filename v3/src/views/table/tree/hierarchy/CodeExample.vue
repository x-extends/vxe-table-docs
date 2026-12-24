<template>
  <div>
    <CodeLight path="table/tree/hierarchy/Demo1">
      <template #tip>
        <!--层级结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeHierarchy')">
          <div>树结构由 tree-config 和 column.tree-node 参数开启，支持渲染带有树层级结构的数据，例如 { id: 'xx', children: [] }</div>
        </vxe-tip>
        <!--层级模式功能限制-->
        <vxe-tip status="error" :title="$t('app.compTips.tableTreeHierarchyD12')">
          <div>该模式下仅支持部分功能，不支持虚拟滚动，数据量大过时不建议使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
