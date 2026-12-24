<template>
  <div>
    <CodeLight path="grid/custom/moveBtn/Demo1">
      <template #tip>
        <!--排序快捷操作按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomMoveBtn')">
          <div>通过设置 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="showSortMoveButton" /> 启用上移和下移排序按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/moveBtn/Demo2">
      <template #tip>
        <!--排序快捷操作按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomMoveBtnD21')">
          <div>设置 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="showSortPutButton" /> 启用置顶和置尾排序按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
