<template>
  <div>
    <CodeLight path="table/checkbox/batch/Demo1" preview-path="/resource/docsImg/table_checkbox_batch.gif">
      <template #tip>
        <!--按键批量范围选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCheckboxBatch')">
          <div>通过 <ApiLink name="table" prop="checkbox-config" />.<ApiLink name="table" prop="isShift" /> 启用批量选中,启用后按住快捷键和鼠标批量选取</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
