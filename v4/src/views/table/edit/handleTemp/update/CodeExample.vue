<template>
  <div>
    <CodeLight path="table/edit/handleTemp/update/Demo1">
      <template #tip>
        <!--修改-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditHandleTempUpdate')">
          <div>数据是自动同步更新的，直接修改数据就可以了</div>
        </vxe-tip>
        <!--修改注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditHandleTempUpdateD12')">
          <div>由内部 CRUD 管理器自动记录操作行为，可以通过 <ApiLink name="table" prop="getUpdateRecords" /> 或 <ApiLink name="table" prop="getUpdateCells" /> 获取，开启 <ApiLink name="table" prop="keep-source" /> 后生效</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/handleTemp/update/Demo2">
      <template #tip>
        <!--除了默认字段字段监听之外-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditHandleTempUpdateD21')">
          <div>除了默认字段字段监听之外，还可以通过 <ApiLink name="table" prop="edit-dirty-config" />.<ApiLink name="table" prop="extraFields" /> 或者 <ApiLink name="table" prop="edit-dirty-config" />.<ApiLink name="table" prop="includeFields" />,<ApiLink name="table" prop="edit-dirty-config" />.<ApiLink name="table" prop="excludeFields" /> 指定或排除哪些字段需要监听数据变化的，对于很多场景并不需要监听所有编辑字段的变化时非常用用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
