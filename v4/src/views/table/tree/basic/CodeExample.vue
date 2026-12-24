<template>
  <div>
    <CodeLight path="table/tree/basic/Demo1">
      <template #tip>
        <!--基础使用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeBasic')">
          <div>树表格，通过配置 <ApiLink name="table" prop="tree-config" /> 和指定列 <ApiLink name="column" prop="tree-node" /> 属性来开启树表格，</div>
          <div>树表格支持两种结构：</div>
          <div>1.父子层级列表，设置 <ApiLink name="table" prop="transform" /> 开启自动将列表转成树结构，通过 <ApiLink name="table" prop="rowField" /> 和 <ApiLink name="table" prop="parentField" />指定字段名</div>
          <div>2.树层级列表，带有树层级的结构</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/basic/Demo2">
      <template #tip>
        <!--树层级列表-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeBasicD21')">
          <div>树数据采用 children 嵌套的树层级列表结构，通过 <ApiLink name="table" prop="tree-config" /> 与列 <ApiLink name="column" prop="tree-node" /> 开启树表格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/basic/Demo3">
      <template #tip>
        <!--默认展开树节点-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeBasicD31')">
          <div>默认展开树节点，通过 <ApiLink name="table" prop="tree-config" />={<ApiLink name="table" prop="expandRowKeys" />: []} 设置默认展开树节点的主键</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/basic/Demo4">
      <template #tip>
        <!--默认展开所有树节点-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeBasicD41')">
          <div>默认展开所有树节点，通过 <ApiLink name="table" prop="tree-config" />={<ApiLink name="table" prop="expandAll" />: true} 设置默认展开所有树节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
