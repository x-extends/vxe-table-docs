<template>
  <div>
    <CodeLight path="grid/edit/autoClear/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自动清除编辑">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="autoClear" /> 设置是否自动清除编辑状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/autoClear/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="设置表格高度">
          <div>设置表格高度，并通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="autoClear" /> 关闭自动清除编辑状态，需要手动调用 <ApiLink name="grid" prop="clearEdit" /> 才能关闭编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
