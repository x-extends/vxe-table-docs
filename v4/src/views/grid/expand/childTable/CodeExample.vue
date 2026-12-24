<template>
  <div>
    <CodeLight path="grid/expand/childTable/Demo1">
      <template #tip>
        <!--实现展开子表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExpandChildTable')">
          <div>展开行中嵌套子表格，展示主从数据</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/childTable/Demo2">
      <template #tip>
        <!--滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExpandChildTableD21')">
          <div>父表格设置高度后出现纵向滚动条，展开行中嵌套子表格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/childTable/Demo3">
      <template #tip>
        <!--固定列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExpandChildTableD31')">
          <div>展开行中嵌套子表格，并将序号列、展开列冻结在左侧，地址列冻结在右侧</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
