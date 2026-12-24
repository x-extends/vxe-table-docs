<template>
  <div>
    <CodeLight path="grid/edit/manual/Demo1">
      <template #tip>
        <!--手动编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditManual')">
          <div>设置 <ApiLink name="grid" prop="edit-config" />={trigger: 'manual', mode: 'row'} 启用行编辑的功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/manual/Demo2">
      <template #tip>
        <!--手动编辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditManualD21')">
          <div>还可以配合 <ApiLink name="grid" prop="revertData" /> 函数实现取消就还原数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
