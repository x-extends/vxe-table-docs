<template>
  <div>
    <CodeLight path="table/edit/handleTemp/pending/Demo1" preview-path="/resource/docsImg/table_handleTemp_pending.gif">
      <template #tip>
        <!--标记-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditHandleTempPending')">
          <div>标记为待删除状态，通过调用 <ApiLink name="table" prop="setPendingRow" /> 方法标记为待删除状态</div>
        </vxe-tip>
        <!--标记注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditHandleTempPendingD12')">
          <div>由内部 CRUD 管理器自动记录操作行为，可以通过 <ApiLink name="table" prop="getPendingRecords" /> 获取；</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/handleTemp/pending/Demo2">
      <template #tip>
        <!--树节点标记为待删除状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditHandleTempPendingD21')">
          <div>树结构下支持将节点标记为待删除状态，并通过 <ApiLink name="table" prop="getPendingRecords" /> 获取</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
