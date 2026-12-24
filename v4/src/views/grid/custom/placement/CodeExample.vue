<template>
  <div>
    <CodeLight path="grid/custom/placement/Demo1">
      <template #tip>
        <!--自定义弹出位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomPlacement')">
          <div>左上角，通过 placement 设置弹出面板位置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo2">
      <template #tip>
        <!--右上角-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomPlacementD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="placement" />='top-right' 将个性化面板显示在右上角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo3">
      <template #tip>
        <!--左下角-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomPlacementD31')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="placement" />='bottom-left' 将个性化面板显示在左下角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo4">
      <template #tip>
        <!--右下角-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomPlacementD41')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="placement" />='bottom-right' 将个性化面板显示在右下角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo5">
      <template #tip>
        <!--自定义弹出位置-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomPlacementD51')">
          <div>左边，当设置为左边时，会自动铺满表格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo6">
      <template #tip>
        <!--自定义弹出位置-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomPlacementD61')">
          <div>右边，当设置为右边时，会自动铺满表格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
