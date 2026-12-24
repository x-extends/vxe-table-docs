<template>
  <div>
    <CodeLight path="table/edit/modalForm/Demo1">
      <template #tip>
        <!--实现弹窗编辑表单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditModalForm')">
          <div>表格不直接编辑，点击新增或编辑时弹出窗口表单进行编辑（与 <ApiLink name="modal" redirect /> 组件配合使用）</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
