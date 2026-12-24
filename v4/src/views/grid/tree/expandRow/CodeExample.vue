<template>
  <div>
    <CodeLight path="grid/tree/expandRow/Demo1">
      <template #tip>
        <!--同时使用展开行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeExpandRow')">
          <div>树结构与展开行同时使用，可分别控制树节点和展开行的展开状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/expandRow/Demo2">
      <template #tip>
        <!--与冻结列同时使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeExpandRowD21')">
          <div>树结构与展开行同时使用，并将左侧姓名列、展开列和右侧日期列冻结</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
