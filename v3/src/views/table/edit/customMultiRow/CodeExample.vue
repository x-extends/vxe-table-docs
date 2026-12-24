<template>
  <div>
    <CodeLight path="table/edit/customMultiRow/Demo1" preview-path="/resource/docsImg/table_edit_custom_multi_row.gif">
      <template #tip>
        <!--自定义实现编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditCustomMultiRow')">
          <div>放弃内置的行编辑功能，通过自定义实现多行编辑功能</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditCustomMultiRowD12')">
          <div>放弃内置的编辑功能后，将不能使用内置的 CRUD 相关的所有方法及数据校验等功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
