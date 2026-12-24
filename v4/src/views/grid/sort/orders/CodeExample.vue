<template>
  <div>
    <CodeLight path="grid/sort/orders/Demo1">
      <template #tip>
        <!--自定义轮询-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortOrders')">
          <div>通过配置 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="orders" />=['asc', 'desc', null] 自定义轮询顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/sort/orders/Demo2">
      <template #tip>
        <!--升降序限制-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridSortOrdersD21')">
          <div>通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="orders" />=['desc', 'asc'] 设置只能降序和升序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
