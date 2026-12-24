<template>
  <div>
    <CodeLight path="grid/radio/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRadioTrigger')">
          <div>单元格触发，通过 <ApiLink name="grid" prop="radio-config" />.<ApiLink name="grid" prop="trigger" /> 指定触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/radio/trigger/Demo2">
      <template #tip>
        <!--行点击触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRadioTriggerD21')">
          <div>通过设置 <ApiLink name="grid" prop="radio-config" />.<ApiLink name="grid" prop="trigger" />='row' 点击行触发选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
