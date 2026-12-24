<template>
  <div>
    <CodeLight path="grid/other/compactCell/Demo1">
      <template #tip>
        <!--紧凑型单元格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherCompactCell')">
          <div>通过 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="height" /> 和 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="padding" /> 来修改默认单元格高度和边距</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="warning" :title="$t('app.compTips.gridOtherCompactCellD12')">
          <div>当行高越小，渲染的单元格数量越多，将会影响流畅度</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridOtherCompactCellD13')">
          <div>建议单元格高度最低不应该低于30px，否则将会导致无法适配标准控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
