<template>
  <div>
    <CodeLight path="table/sort/orders/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义触发排序的轮询顺序">
          <div>通过配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="orders" />=['asc', 'desc', null] 自定义轮询顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/sort/orders/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="升降序限制">
          <div>通过 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="orders" />=['desc', 'asc'] 设置只能降序和升序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
