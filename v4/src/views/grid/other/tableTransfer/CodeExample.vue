<template>
  <div>
    <CodeLight path="grid/other/tableTransfer/Demo1" preview-path="/resource/docsImg/table_other_table_transfer.gif">
      <template #tip>
        <!--实现表格穿梭框选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherTableTransfer')">
          <div>实现表格穿梭框选择，支持点击选择或者跨表直接拖拽</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridOtherTableTransferD12')">
          <div>跨表拖拽需要确保数据主键不重复，通过 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="keyField" /> 指定主键字段名</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
