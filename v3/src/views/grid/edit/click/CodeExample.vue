<template>
  <div>
    <CodeLight path="grid/edit/click/Demo1">
      <template #tip>
        <!--单击编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditClick')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="trigger" />=click 设置单击模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/click/Demo2">
      <template #tip>
        <!--设置表格高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditClickD21')">
          <div>设置表格高度后，通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="trigger" />='click' 设置单元格模式单击编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
