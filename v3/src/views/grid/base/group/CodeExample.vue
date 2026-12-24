<template>
  <div>
    <CodeLight path="grid/base/group/Demo1">
      <template #tip>
        <!--分组表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseGroup')">
          <div>当数据结构比较复杂的时候，可以使用多级表头来更加直观的显示数据</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/group/Demo2">
      <template #tip>
        <!--分组表头与固定列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseGroupD21')">
          <div>通过 <ApiLink name="grid" prop="fixed" /> 将分组列头整组固定在左右两侧，示例可切换各分组列的冻结位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
