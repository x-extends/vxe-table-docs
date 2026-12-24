<template>
  <div>
    <CodeLight path="table/edit/manual/Demo1">
      <template #tip>
        <!--手动编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditManual')">
          <div>设置 <ApiLink name="table" prop="edit-config" />={trigger: 'manual', mode: 'row'} 启用行编辑的功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/manual/Demo2">
      <template #tip>
        <!--取消还原数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditManualD21')">
          <div>还可以配合 <ApiLink name="table" prop="revertData" /> 函数实现取消就还原数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
