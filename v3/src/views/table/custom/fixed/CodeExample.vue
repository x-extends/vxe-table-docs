<template>
  <div>
    <CodeLight path="table/custom/fixed/Demo1">
      <template #tip>
        <!--允许调整列冻结-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomFixed')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="allowFixed" /> 启用，默认最低允许冻结 4 列，可以通过设置 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="maxFixedSize" />=0 来取消最大冻结列数量限制</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/fixed/Demo2">
      <template #tip>
        <!--弹窗模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomFixedD21')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
