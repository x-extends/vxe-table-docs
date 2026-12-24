<template>
  <div>
    <CodeLight path="table/sort/orders/Demo1">
      <template #tip>
        <!--自定义轮询-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortOrders')">
          <div>通过配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="orders" />=['asc', 'desc', null] 自定义轮询顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/sort/orders/Demo2">
      <template #tip>
        <!--升降序限制-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableSortOrdersD21')">
          <div>通过 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="orders" />=['desc', 'asc'] 设置只能降序和升序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
