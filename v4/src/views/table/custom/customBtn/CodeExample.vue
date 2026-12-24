<template>
  <div>
    <CodeLight path="table/custom/customBtn/Demo1">
      <template #tip>
        <!--自定义触发按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomCustomBtn')">
          <div>通过自定义按钮触发表格的增删等操作</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/customBtn/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomCustomBtnD21')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/customBtn/Demo3">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomCustomBtnD31')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='drawer' 以抽屉模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
