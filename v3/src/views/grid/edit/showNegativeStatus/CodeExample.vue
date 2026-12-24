<template>
  <div>
    <CodeLight path="grid/edit/showNegativeStatus/Demo1" preview-path="/resource/docsImg/table_edit_show_negativeS_status.gif">
      <template #tip>
        <!--负数自动标红-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditShowNegativeStatus')">
          <div>通过 <ApiLink name="column" prop="edit-render" />.<ApiLink name="column" prop="showNegativeStatus" /> 启用负数自动显示红色字体</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditShowNegativeStatusD12')">
          <div>需要注意只要特定的控件才支持自动显示负数标红</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
