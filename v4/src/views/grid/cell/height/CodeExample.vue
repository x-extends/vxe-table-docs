<template>
  <div>
    <CodeLight path="grid/cell/height/Demo1">
      <template #tip>
        <!--设置行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCellHeight')">
          <div>可以通过 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="height" /> 设置所有单元格高度</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridCellHeightD12')">
          <div>如果同时设置 <ApiLink name="grid" prop="show-overflow" /> 则固定高度，否则是最小高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cell/height/Demo2">
      <template #tip>
        <!--表头单元格高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellHeightD21')">
          <div>可以通过 <ApiLink name="grid" prop="header-cell-config" />.<ApiLink name="grid" prop="height" /> 设置所有表头单元格高度</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridCellHeightD22')">
          <div>如果同时设置 <ApiLink name="grid" prop="show-header-overflow" /> 则固定高度，否则是最小高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cell/height/Demo3">
      <template #tip>
        <!--表尾单元格高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellHeightD31')">
          <div>可以通过 <ApiLink name="grid" prop="footer-cell-config" />.<ApiLink name="grid" prop="height" /> 设置所有表尾单元格高度</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridCellHeightD32')">
          <div>如果同时设置 <ApiLink name="grid" prop="show-footer-overflow" /> 则固定高度，否则是最小高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
