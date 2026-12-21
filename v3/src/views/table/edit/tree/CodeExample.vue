<template>
  <div>
    <CodeLight path="table/edit/tree/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="树结构编辑">
          <div>树结构表格中支持单元格编辑，并通过 CRUD 管理器管理新增、删除、修改</div>
        </vxe-tip>
        <vxe-tip status="error" title="开启 模式后可支持插入子节点">
          <div>开启 <ApiLink name="table" prop="transform" /> 模式后可支持插入子节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
