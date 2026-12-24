<template>
  <div>
    <CodeLight path="table/custom/immediate/Demo1">
      <template #tip>
        <!--实时更新-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomImmediate')">
          <div>通过设置 <ApiLink name="table" prop="immediate" /> 开启操作后实时更新</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/immediate/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomImmediateD21')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
