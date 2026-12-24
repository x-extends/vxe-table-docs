<template>
  <div>
    <CodeLight path="grid/custom/customBtn/Demo1">
      <template #tip>
        <!--自定义触发按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomCustomBtn')">
          <div>通过自定义按钮触发表格的增删等操作</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/customBtn/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomCustomBtnD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/customBtn/Demo3">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomCustomBtnD31')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='drawer' 以抽屉模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
