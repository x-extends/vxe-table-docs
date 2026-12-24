<template>
  <div>
    <CodeLight path="grid/custom/immediate/Demo1">
      <template #tip>
        <!--实时更新-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomImmediate')">
          <div>通过设置 <ApiLink name="grid" prop="immediate" /> 开启操作后实时更新</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/immediate/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomImmediateD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
