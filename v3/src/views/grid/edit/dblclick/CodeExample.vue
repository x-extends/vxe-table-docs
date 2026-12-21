<template>
  <div>
    <CodeLight path="grid/edit/dblclick/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="双击编辑">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="trigger" />=dblclick 设置双击模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/dblclick/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="设置表格高度">
          <div>设置表格高度后，通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="trigger" />='dblclick' 设置单元格模式双击编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
