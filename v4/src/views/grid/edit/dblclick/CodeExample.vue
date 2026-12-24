<template>
  <div>
    <CodeLight path="grid/edit/dblclick/Demo1">
      <template #tip>
        <!--双击编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditDblclick')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="trigger" />=dblclick 设置双击模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/dblclick/Demo2">
      <template #tip>
        <!--设置表格高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditDblclickD21')">
          <div>设置表格高度后，通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="trigger" />='dblclick' 设置单元格模式双击编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
