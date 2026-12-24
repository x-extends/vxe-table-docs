<template>
  <div>
    <CodeLight path="grid/edit/mode/Demo1">
      <template #tip>
        <!--编辑模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditMode')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="mode" />=cell 设置单元格编辑模式模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
