<template>
  <div>
    <CodeLight path="grid/tree/sort/Demo1">
      <template #tip>
        <!--排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeSort')">
          <div>树表格按列排序时，支持对深层树节点进行排序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/sort/Demo2">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeSortD21')">
          <div>树结构场景下使用服务端排序，通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="remote" /> 开启</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
