<template>
  <div>
    <CodeLight path="table/edit/drawerForm/Demo1">
      <template #tip>
        <!--实现抽屉编辑表单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditDrawerForm')">
          <div>表格不直接编辑，点击新增或编辑时弹出抽屉表单进行编辑（与 <ApiLink name="drawer" redirect /> 组件配合使用）</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
