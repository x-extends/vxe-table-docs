<template>
  <div>
    <CodeLight path="table/edit/handleTemp/revert/Demo1">
      <template #tip>
        <!--恢复-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditHandleTempRevert')">
          <div>恢复被改动的临时数据，通过调用 <ApiLink name="table" prop="revertData" /> 方法将数据恢复到上一次未改动之前的值，如果恢复已删除的数据，则默认还原到顶部位置</div>
        </vxe-tip>
        <!--恢复注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditHandleTempRevertD12')">
          <div>由内部 CRUD 管理器自动记录操作行为，开启 <ApiLink name="table" prop="keep-source" /> 后生效</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
