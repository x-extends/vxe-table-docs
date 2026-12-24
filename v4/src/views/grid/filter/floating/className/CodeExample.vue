<template>
  <div>
    <CodeLight path="grid/filter/floating/className/Demo1">
      <template #tip>
        <!--自定义样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterFloatingClassName')">
          <div>通过 <ApiLink name="grid" prop="floating-filter-config" />.<ApiLink name="grid" prop="cellClassName" /> 来给筛选控件添加 class 修改样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
