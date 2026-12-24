<template>
  <div>
    <CodeLight path="grid/rowGroup/handleSet/Demo1" preview-path="/resource/docsImg/table_row_roup_handle_set.gif">
      <template #tip>
        <!--手动设置分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupHandleSet')">
          <div>通过配置 <ApiLink name="grid" prop="setRowGroups" /> 设置分组与<ApiLink name="grid" prop="clearRowGroups" /> 取消分组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
