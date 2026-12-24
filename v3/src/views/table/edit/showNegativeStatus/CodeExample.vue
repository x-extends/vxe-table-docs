<template>
  <div>
    <CodeLight path="table/edit/showNegativeStatus/Demo1" preview-path="/resource/docsImg/table_edit_show_negativeS_status.gif">
      <template #tip>
        <!--负数自动标红-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditShowNegativeStatus')">
          <div>通过 <ApiLink name="column" prop="edit-render" />.<ApiLink name="column" prop="showNegativeStatus" /> 启用负数自动显示红色字体</div>
        </vxe-tip>
        <!--负数标红-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditShowNegativeStatusD12')">
          <div>需要注意只要特定的控件才支持自动显示负数标红</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
