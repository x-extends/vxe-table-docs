<template>
  <div>
    <CodeLight path="grid/editRender/enabled/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="启用编辑">
          <div>通过 <ApiLink name="grid" prop="editRender" />.<ApiLink name="grid" prop="enabled" /> 方式禁用控件，实现表格编辑中对列的权限控制</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/editRender/enabled/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="启用与关闭">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="enabled" /> 整个表格禁用编剧</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
