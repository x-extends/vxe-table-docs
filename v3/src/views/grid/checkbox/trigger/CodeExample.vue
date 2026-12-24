<template>
  <div>
    <CodeLight path="grid/checkbox/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCheckboxTrigger')">
          <div>单元格触发，通过 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="trigger" /> 指定触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/checkbox/trigger/Demo2">
      <template #tip>
        <!--行点击触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCheckboxTriggerD21')">
          <div>通过设置 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="trigger" />='row' 点击行触发勾选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
