<template>
  <div>
    <CodeLight path="table/custom/sort/Demo1">
      <template #tip>
        <!--允许拖拽列顺序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomSort')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="allowSort" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/sort/Demo2">
      <template #tip>
        <!--分组列头和平级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomSortD21')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="allowSort" /> 启用列顺序拖拽，支持分组列头及平级列拖拽</div>
        </vxe-tip>
        <!--允许拖拽列顺序注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableCustomSortD22')">
          <div>分组列头的子列拖拽只对 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="immediate" /> 有效</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/sort/Demo3">
      <template #tip>
        <!--分组列头和跨级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomSortD31')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="allowSort" /> 启用列顺序拖拽，支持分组列头及跨级拖拽</div>
        </vxe-tip>
        <!--允许拖拽列顺序注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableCustomSortD32')">
          <div>分组列头的子列拖拽只对 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="immediate" /> 有效</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
