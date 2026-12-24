<template>
  <div>
    <CodeLight path="grid/edit/handleTemp/pending/Demo1" preview-path="/resource/docsImg/table_handleTemp_pending.gif">
      <template #tip>
        <!--标记-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditHandleTempPending')">
          <div>标记为待删除状态，通过调用 <ApiLink name="grid" prop="setPendingRow" /> 方法标记为待删除状态</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditHandleTempPendingD12')">
          <div>由内部 CRUD 管理器自动记录操作行为，可以通过 <ApiLink name="grid" prop="getPendingRecords" /> 获取</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/handleTemp/pending/Demo2">
      <template #tip>
        <!--树节点标记为待删除状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditHandleTempPendingD21')">
          <div>树结构下支持将节点标记为待删除状态，并通过 <ApiLink name="grid" prop="getPendingRecords" /> 获取</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
