<template>
  <div>
    <CodeLight path="grid/cell/verticalAlign/Demo1">
      <template #tip>
        <!--设置垂直对齐-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCellVerticalAlign')">
          <div>通过 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="height" /> 与 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="verticalAlign" /> 设置所有列或指定列垂直对齐方式，默认为垂直居中</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cell/verticalAlign/Demo2">
      <template #tip>
        <!--设置垂直对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCellVerticalAlignD21')">
          <div>指定列 <ApiLink name="column" prop="vertical-align" /> 设置垂直对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
