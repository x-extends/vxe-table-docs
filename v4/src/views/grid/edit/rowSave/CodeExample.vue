<template>
  <div>
    <CodeLight path="grid/edit/rowSave/Demo1">
      <template #tip>
        <!--实现行保存功能-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRowSave')">
          <div>内置的输入控件默认是懒更新，可以通过 <ApiLink name="column" prop="edit-render" />.<ApiLink name="column" prop="immediate" /> 设置为实时更新，配合行编辑实现单独行保存给你</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
