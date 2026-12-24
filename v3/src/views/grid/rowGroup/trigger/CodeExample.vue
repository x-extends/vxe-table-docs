<template>
  <div>
    <CodeLight path="grid/rowGroup/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupTrigger')">
          <div>点击单元格触发，通过配置 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="trigger" /> 设置展开的触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/trigger/Demo2">
      <template #tip>
        <!--点击行触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupTriggerD21')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="trigger" />='row' 设置点击行触发分组展开或收起</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
