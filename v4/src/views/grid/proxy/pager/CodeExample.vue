<template>
  <div>
    <CodeLight path="grid/proxy/pager/Demo1">
      <template #tip>
        <!--分页查询接口-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxyPager')">
          <div>分页查询跟列表查询的配置是一模一样的，区别就是多加一个分页配置项 <ApiLink name="grid" prop="pager-config" />，以及接口响应结果带分页信息</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/proxy/pager/Demo2">
      <template #tip>
        <!--同时加载表尾数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridProxyPagerD21')">
          <div>分页查询的同时加载表尾数据，接口响应中通过 <code>footerData</code> 字段返回表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
