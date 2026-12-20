<template>
  <div>
    <CodeLight path="grid/proxy/query/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="配置查询接口">
          <div>只需要配置好数据源即可；非常简单就可以渲染一个表格，从每个页面重复写冗余的代码中解放出来。</div>
          <div>通过 <ApiLink name="grid" prop="proxy-config" />.<ApiLink name="grid" prop="ajax" />.query 配置查询接口</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/proxy/query/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="同时加载表尾数据">
          <div>同时加载表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
