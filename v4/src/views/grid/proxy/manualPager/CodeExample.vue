<template>
  <div>
    <CodeLight path="grid/proxy/manualPager/Demo1">
      <template #tip>
        <!--手动调用 - 操作分页-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxyManualPager')">
          <div>手动调用分页方法切换页码、每页条数或重新加载</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/proxy/manualPager/Demo2">
      <template #tip>
        <!--直接修改绑定的数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridProxyManualPagerD21')">
          <div>直接修改 <ApiLink name="grid" prop="pager-config" /> 中的 currentPage、pageSize，然后调用 <ApiLink name="grid" prop="commitProxy" /> 重新查询</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
