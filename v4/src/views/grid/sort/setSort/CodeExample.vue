<template>
  <div>
    <CodeLight path="grid/sort/setSort/Demo1">
      <template #tip>
        <!--手动操作排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortSetSort')">
          <div>通过调用 <ApiLink name="grid" prop="setSort" /> 等方法手动操作本地排序</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridSortSetSortD12')">
          <div>需要注意调用 <ApiLink name="grid" prop="setSort" /> 方法是不会触发任何事件的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/sort/setSort/Demo2">
      <template #tip>
        <!--手动操作排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridSortSetSortD21')">
          <div>实现单列的服务端排序，通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="remote" /> 配合 <ApiLink name="grid" prop="sort-change" /> 事件实现</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/sort/setSort/Demo3">
      <template #tip>
        <!--手动操作排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridSortSetSortD31')">
          <div>实现多列的服务端排序，通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="multiple" /> 和 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="remote" /> 配合 <ApiLink name="grid" prop="sort-change" /> 和 <ApiLink name="grid" prop="clear-all-sort" /> 事件实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
