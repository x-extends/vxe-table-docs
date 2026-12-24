<template>
  <div>
    <CodeLight path="grid/proxy/manualSort/Demo1">
      <template #tip>
        <!--手动调用 - 操作排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxyManualSort')">
          <div>手动设置排序条件实现单列服务端排序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/proxy/manualSort/Demo2">
      <template #tip>
        <!--手动调用 - 操作排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridProxyManualSortD21')">
          <div>实现多列的服务端排序，通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="multiple" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
