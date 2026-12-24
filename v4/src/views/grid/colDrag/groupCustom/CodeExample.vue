<template>
  <div>
    <CodeLight path="grid/colDrag/groupCustom/Demo1">
      <template #tip>
        <!--分组个性化设置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragGroupCustom')">
          <div>通过 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="drag" /> 启用列头拖拽排序，支持分组列头的同级与跨级拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/colDrag/groupCustom/Demo2">
      <template #tip>
        <!--分组个性化设置-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridColDragGroupCustomD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="immediate" /> 支持个性化分组列的拖拽排序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
