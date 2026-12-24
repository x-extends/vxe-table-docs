<template>
  <div>
    <CodeLight path="grid/colResizable/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColResizableFixed')">
          <div>冻结左列宽拖动（冻结左不允许超过表格右边距）</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/colResizable/fixed/Demo2">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridColResizableFixedD21')">
          <div>冻结右列宽拖动（冻结右不允许超过表格左边距）</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/colResizable/fixed/Demo3">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridColResizableFixedD31')">
          <div>左右冻结列宽拖动（冻结左不允许超过冻结右，冻结右不允许超过冻结左）</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
