<template>
  <div>
    <CodeLight path="table/tree/lazyEdit/Demo1">
      <template #tip>
        <!--懒加载 - 可编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeLazyEdit')">
          <div>树结构表格开启编辑与 <ApiLink name="table" prop="tree-config" /> 的 <code>lazy</code> 懒加载，可在节点下插入子节点并编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
