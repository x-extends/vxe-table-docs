<template>
  <div>
    <CodeLight path="grid/edit/click/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单击编辑">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="trigger" />=click 设置单击模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/click/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="设置表格高度">
          <div>设置表格高度后，通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="trigger" />='click' 设置单元格模式单击编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
