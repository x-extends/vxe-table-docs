<template>
  <div>
    <CodeLight path="global/menus/table/base/Demo1" :extra-imports="['./demo1.table.menus.ts']">
      <template #tip>
        <!--右键菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalMenusTableBase')">
          <div>演示在 <ApiLink name="table" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/menus/table/base/Demo2" :extra-imports="['./demo1.table.menus.ts']">
      <template #tip>
        <!--Grid 使用方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalMenusTableBaseD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
