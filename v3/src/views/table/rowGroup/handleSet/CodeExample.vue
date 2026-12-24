<template>
  <div>
    <CodeLight path="table/rowGroup/handleSet/Demo1" preview-path="/resource/docsImg/table_row_roup_handle_set.gif">
      <template #tip>
        <!--手动操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowGroupHandleSet')">
          <div>通过配置 <ApiLink name="table" prop="setRowGroups" /> 设置分组与<ApiLink name="table" prop="clearRowGroups" /> 取消分组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
