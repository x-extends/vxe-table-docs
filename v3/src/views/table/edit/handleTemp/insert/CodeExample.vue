<template>
  <div>
    <CodeLight path="table/edit/handleTemp/insert/Demo1">
      <template #tip>
        <!--新增-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditHandleTempInsert')">
          <div>插入临时数据，通过调用 <ApiLink name="table" prop="insert" /> 或 <ApiLink name="table" prop="insertAt" /> 方法插入临时数据，需要注意 <ApiLink name="table" prop="setEditRow" /> 默认是不会自动聚焦的，如果需要自动聚焦需要指定字段</div>
        </vxe-tip>
        <!--新增注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditHandleTempInsertD12')">
          <div>由内部 CRUD 管理器自动记录操作行为，可以通过 <ApiLink name="table" prop="getInsertRecords" /> 获取；临时数据跟数据源是无关的，不存在数据同步的关系</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/handleTemp/insert/Demo2">
      <template #tip>
        <!--树节点插入临时数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditHandleTempInsertD21')">
          <div>树结构下支持插入临时数据，包括顶部、尾部及指定节点位置的插入</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditHandleTempInsertD22')">
          <div>平级结构：全功能支持</div>
          <div>层级结构：仅支持部分功能，仅支持第一级插入</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
