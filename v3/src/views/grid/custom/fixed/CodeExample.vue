<template>
  <div>
    <CodeLight path="grid/custom/fixed/Demo1">
      <template #tip>
        <!--允许调整列冻结-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomFixed')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="allowFixed" /> 启用，默认最低允许冻结 4 列，可以通过设置 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="maxFixedSize" />=0 来取消最大冻结列数量限制</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/fixed/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomFixedD21')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
