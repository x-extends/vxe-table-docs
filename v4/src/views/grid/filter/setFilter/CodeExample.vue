<template>
  <div>
    <CodeLight path="grid/filter/setFilter/Demo1">
      <template #tip>
        <!--手动筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterSetFilter')">
          <div>手动操作本地筛选，调用 <ApiLink name="grid" prop="setFilter" /> 或 <ApiLink name="grid" prop="setFilterByEvent" /> 方法</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridFilterSetFilterD12')">
          <div>需要注意调用 <ApiLink name="grid" prop="setFilter" /> 方法是不会触发任何事件的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/filter/setFilter/Demo2">
      <template #tip>
        <!--手动筛选-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridFilterSetFilterD21')">
          <div>实现多列的服务端筛选，通过 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="remote" /> 配合 <ApiLink name="grid" prop="filter-change" /> 和 <ApiLink name="grid" prop="clear-all-filter" /> 事件实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
