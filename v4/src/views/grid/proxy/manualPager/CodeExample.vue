<template>
  <div>
    <CodeLight path="grid/proxy/manualPager/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="切换页数">
          <div>手动调用分页方法切换页码、每页条数或重新加载</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/proxy/manualPager/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="直接修改绑定的数据">
          <div>直接修改 <ApiLink name="grid" prop="pager-config" /> 中的 currentPage、pageSize，然后调用 <ApiLink name="grid" prop="commitProxy" /> 重新查询</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
