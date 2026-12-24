<template>
  <div>
    <CodeLight path="table/sort/setSort/Demo1">
      <template #tip>
        <!--手动操作排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortSetSort')">
          <div>通过调用 <ApiLink name="table" prop="setSort" /> 等方法手动操作本地排序</div>
        </vxe-tip>
        <!--注意调用 方法是不会触发任何事件-->
        <vxe-tip status="error" :title="$t('app.compTips.tableSortSetSortD12')">
          <div>需要注意调用 <ApiLink name="table" prop="setSort" /> 方法是不会触发任何事件的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/sort/setSort/Demo2">
      <template #tip>
        <!--单列的服务端排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableSortSetSortD21')">
          <div>实现单列的服务端排序，通过 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="remote" /> 配合 <ApiLink name="table" prop="sort-change" /> 事件实现</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/sort/setSort/Demo3">
      <template #tip>
        <!--多列的服务端排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableSortSetSortD31')">
          <div>实现多列的服务端排序，通过 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="multiple" /> 和 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="remote" /> 配合 <ApiLink name="table" prop="sort-change" /> 和 <ApiLink name="table" prop="clear-all-sort" /> 事件实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
