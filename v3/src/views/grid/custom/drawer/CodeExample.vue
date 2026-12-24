<template>
  <div>
    <CodeLight path="grid/custom/drawer/Demo1">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomDrawer')">
          <div>通过设置 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='drawer' 启用窗口模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
