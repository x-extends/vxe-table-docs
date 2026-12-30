<template>
  <div>
    <CodeLight path="table/tree/multiNode/Demo1">
      <template #tip>
        <!--多树节点列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeMultiNode')">
          <div>展示15级树节点列表</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.tableTreeMultiNodeD12')">
          <div>树节点达到十几层且每层子项较多时，数据量可能快速膨胀至几十万甚至上百万行，超出表格可渲染上限。建议做好分页、懒加载或数据量限制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
