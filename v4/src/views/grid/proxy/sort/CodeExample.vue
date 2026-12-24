<template>
  <div>
    <CodeLight path="grid/proxy/sort/Demo1">
      <template #tip>
        <!--集成排序查询-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxySort')">
          <div>服务端筛选使用数据代理，通过设置参数 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="remote" /> 和 <ApiLink name="grid" prop="proxy-config" />.<ApiLink name="grid" prop="sort" /> 就可以实现自动调用 query 查询</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/proxy/sort/Demo2">
      <template #tip>
        <!--默认排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridProxySortD21')">
          <div>通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="defaultSort" /> 设置默认排序字段与排序方式，查询时自动携带排序参数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
