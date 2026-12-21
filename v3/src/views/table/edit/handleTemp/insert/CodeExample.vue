<template>
  <div>
    <CodeLight path="table/edit/handleTemp/insert/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="新增">
          <div>插入临时数据，通过调用 <ApiLink name="table" prop="insert" /> 或 <ApiLink name="table" prop="insertAt" /> 方法插入临时数据，需要注意 <ApiLink name="table" prop="setEditRow" /> 默认是不会自动聚焦的，如果需要自动聚焦需要指定字段</div>
        </vxe-tip>
        <vxe-tip status="error" title="新增注意事项">
          <div>由内部 CRUD 管理器自动记录操作行为，可以通过 <ApiLink name="table" prop="getInsertRecords" /> 获取；临时数据跟数据源是无关的，不存在数据同步的关系</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/handleTemp/insert/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="树节点插入临时数据">
          <div>树结构下支持插入临时数据，包括顶部、尾部及指定节点位置的插入</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>平级结构：全功能支持</div>
          <div>层级结构：仅支持部分功能，仅支持第一级插入</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
