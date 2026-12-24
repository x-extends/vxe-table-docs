<template>
  <div>
    <CodeLight path="grid/edit/checkboxCol/Demo1">
      <template #tip>
        <!--实现复选框启用编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditCheckboxCol')">
          <div>通过 <ApiLink name="column" prop="edit-render" />.<ApiLink name="column" prop="enabled" /> 来实现列编辑功能的启用与关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
