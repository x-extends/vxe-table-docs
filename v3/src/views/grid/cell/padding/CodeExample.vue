<template>
  <div>
    <CodeLight path="grid/cell/padding/Demo1">
      <template #tip>
        <!--设置单元格边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCellPadding')">
          <div>可以通过 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="padding" /> 显示单元格边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cell/padding/Demo2">
      <template #tip>
        <!--也可以单独设置上下左右的边距-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellPaddingD21')">
          <div>通过 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="padding" /> 单独设置上下左右的边距</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCellPaddingD22')">
          <div>当单元格高度被修改低于标准行高时，需要去掉内边距的场景就可以用到</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cell/padding/Demo3">
      <template #tip>
        <!--表头单元格边距-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellPaddingD31')">
          <div>可以通过 <ApiLink name="grid" prop="header-cell-config" />.<ApiLink name="grid" prop="padding" /> 显示表头单元格边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cell/padding/Demo4">
      <template #tip>
        <!--表尾单元格边距-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellPaddingD41')">
          <div>可以通过 <ApiLink name="grid" prop="footer-cell-config" />.<ApiLink name="grid" prop="padding" /> 显示表尾单元格的边距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
