<template>
  <div>
    <CodeLight path="grid/tree/line/showLine/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="连接线">
          <div>通过配置 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="table" prop="showLine" /> 属性来开启树节点连接线，<ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="showRootLine" /> 用于控制是否显示根节点连接线</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/line/showLine/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="单选框与连接线">
          <div>开启树节点连接线，同时配置单选框列进行选择</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/line/showLine/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="复选框与连接线">
          <div>开启树节点连接线，同时配置复选框列进行选择</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/line/showLine/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="筛选与排序">
          <div>开启树节点连接线，同时使用列筛选和排序功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
