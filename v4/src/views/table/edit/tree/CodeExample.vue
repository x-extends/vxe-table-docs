<template>
  <div>
    <CodeLight path="table/edit/tree/Demo1">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditTree')">
          <div>树结构表格中支持单元格编辑，并通过 CRUD 管理器管理新增、删除、修改</div>
        </vxe-tip>
        <!--开启 模式后可支持插入子节点-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditTreeD12')">
          <div>开启 <ApiLink name="table" prop="transform" /> 模式后可支持插入子节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
