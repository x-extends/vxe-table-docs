<template>
  <div>
    <CodeLight path="table/custom/modal/Demo1">
      <template #tip>
        <!--窗口模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomModal')">
          <div>通过设置 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='modal' 启用窗口模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
