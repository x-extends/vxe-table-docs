<template>
  <div>
    <CodeLight path="table/search/tree/Demo1">
      <template #tip>
        <!--实现树形表格搜索-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSearchTree')">
          <div>通过搜索条件过滤树结构数据并高亮匹配内容，搜索后自动展开所有树节点</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/search/tree/Demo2">
      <template #tip>
        <!--深度搜索每一项-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableSearchTreeD21')">
          <div>使用 <code>searchTree</code> 的 <code>isEvery: true</code> 深度搜索每一项数据，并保留匹配项的完整子级结构</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
