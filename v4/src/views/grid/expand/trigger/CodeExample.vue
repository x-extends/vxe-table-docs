<template>
  <div>
    <CodeLight path="grid/expand/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExpandTrigger')">
          <div>默认通过点击展开列中的图标按钮触发展开行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/trigger/Demo2">
      <template #tip>
        <!--点击单元格触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExpandTriggerD21')">
          <div>通过 <ApiLink name="grid" prop="expand-config" />.<ApiLink name="grid" prop="trigger" />='cell' 设置点击单元格触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/trigger/Demo3">
      <template #tip>
        <!--点击行触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExpandTriggerD31')">
          <div>通过 <ApiLink name="grid" prop="expand-config" />.<ApiLink name="grid" prop="trigger" />='row' 设置点击行触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/trigger/Demo4">
      <template #tip>
        <!--手动触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExpandTriggerD41')">
          <div>通过 <ApiLink name="grid" prop="expand-config" />.<ApiLink name="grid" prop="trigger" />='manual' 设置手动触发，只能通过函数式调用 <ApiLink name="grid" prop="toggleRowExpand" /> 等方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
