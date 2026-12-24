<template>
  <div>
    <CodeLight path="global/commands/table/base/Demo1" :extra-imports="['./demo1.table.commands.ts']">
      <template #tip>
        <!--工具栏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalCommandsTableBase')">
          <div>演示在 <ApiLink name="table" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/commands/table/base/Demo2" :extra-imports="['./demo1.table.commands.ts']">
      <template #tip>
        <!--Grid 使用方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalCommandsTableBaseD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
