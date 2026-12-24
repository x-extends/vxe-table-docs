<template>
  <div>
    <CodeLight path="table/expand/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExpandTrigger')">
          <div>默认点击展开按钮触发，通过 <ApiLink name="table" prop="expand-config" />.<ApiLink name="table" prop="trigger" /> 可配置其他触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/expand/trigger/Demo2">
      <template #tip>
        <!--点击单元格触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableExpandTriggerD21')">
          <div>通过 <ApiLink name="table" prop="expand-config" />.<ApiLink name="table" prop="trigger" />='cell' 设置点击单元格触发展开</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/expand/trigger/Demo3">
      <template #tip>
        <!--点击行触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableExpandTriggerD31')">
          <div>通过 <ApiLink name="table" prop="expand-config" />.<ApiLink name="table" prop="trigger" />='row' 设置点击行触发展开</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/expand/trigger/Demo4">
      <template #tip>
        <!--手动触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableExpandTriggerD41')">
          <div>设置 <ApiLink name="table" prop="expand-config" />.<ApiLink name="table" prop="trigger" />='manual' 后只能通过函数式方法手动触发展开</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
