<template>
  <div>
    <CodeLight path="grid/base/autoBreak/Demo1">
      <template #tip>
        <!--自适应单元格高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseAutoBreak')">
          <div>通过 <ApiLink name="grid" prop="show-overflow" />=false 设置自适应单元格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/autoBreak/Demo2">
      <template #tip>
        <!--自适应单元格高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseAutoBreakD21')">
          <div>如果希望自适应高度的同时，再限制最大高度，可以使用 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="maxHeight" /> 来设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
