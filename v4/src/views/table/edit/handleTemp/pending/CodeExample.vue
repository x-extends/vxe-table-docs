<template>
  <div>
    <CodeLight path="table/edit/handleTemp/pending/Demo1" preview-path="/resource/docsImg/table_handleTemp_pending.gif">
      <template #tip>
        <vxe-tip status="primary" title="标记">
          <div>标记为待删除状态，通过调用 <ApiLink name="table" prop="setPendingRow" /> 方法标记为待删除状态</div>
        </vxe-tip>
        <vxe-tip status="error" title="标记注意事项">
          <div>由内部 CRUD 管理器自动记录操作行为，可以通过 <ApiLink name="table" prop="getPendingRecords" /> 获取；</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/handleTemp/pending/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="树节点标记为待删除状态">
          <div>树结构下支持将节点标记为待删除状态，并通过 <ApiLink name="table" prop="getPendingRecords" /> 获取</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
