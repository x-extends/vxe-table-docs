<template>
  <div>
    <CodeLight path="table/tree/leveling/Demo1">
      <template #tip>
        <!--平级结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeLeveling')">
          <div>树结构由 tree-config 和 column.tree-node 参数开启，支持自动转换带有父子层级字段的平级列表数据，例如 { id: 'xx', parentId: 'xx' }。只需要设置 tree-config.transform 就可以开启自动转换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
