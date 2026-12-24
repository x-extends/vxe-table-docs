<template>
  <div>
    <CodeLight path="grid/custom/checkMethod/Demo1">
      <template #tip>
        <!--禁用操作操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomCheckMethod')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="checkMethod" /> 来控制是否允许勾选个性化设置的操作列</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/checkMethod/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomCheckMethodD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/checkMethod/Demo3">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomCheckMethodD31')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='drawer' 以抽屉模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
