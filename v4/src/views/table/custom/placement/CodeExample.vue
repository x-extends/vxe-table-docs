<template>
  <div>
    <CodeLight path="table/custom/placement/Demo1">
      <template #tip>
        <!--自定义弹出位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomPlacement')">
          <div>左上角，通过 placement 设置弹出面板位置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/placement/Demo2">
      <template #tip>
        <!--右上角-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomPlacementD21')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="placement" />='top-right' 将个性化面板显示在右上角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/placement/Demo3">
      <template #tip>
        <!--左下角-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomPlacementD31')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="placement" />='bottom-left' 将个性化面板显示在左下角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/placement/Demo4">
      <template #tip>
        <!--右下角-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomPlacementD41')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="placement" />='bottom-right' 将个性化面板显示在右下角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/placement/Demo5">
      <template #tip>
        <!--左边-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomPlacementD51')">
          <div>左边，当设置为左边时，会自动铺满表格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/placement/Demo6">
      <template #tip>
        <!--右边-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomPlacementD61')">
          <div>右边，当设置为右边时，会自动铺满表格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
