<template>
  <div>
    <CodeLight path="table/custom/drawer/Demo1">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomDrawer')">
          <div>通过设置 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='drawer' 启用窗口模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
