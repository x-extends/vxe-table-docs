<template>
  <div>
    <CodeLight path="table/edit/handleTemp/remove/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="删除">
          <div>移除临时数据，通过调用 <ApiLink name="table" prop="remove" /> 方法移除临时数据</div>
        </vxe-tip>
        <vxe-tip status="error" title="删除注意事项">
          <div>由内部 CRUD 管理器自动记录操作行为，可以通过 <ApiLink name="table" prop="getRemoveRecords" /> 获取；临时数据跟数据源是无关的，不存在数据同步的关系</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/handleTemp/remove/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="树节点移除临时数据">
          <div>树结构下支持移除临时数据节点，通过 <ApiLink name="table" prop="remove" /> 方法移除</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
