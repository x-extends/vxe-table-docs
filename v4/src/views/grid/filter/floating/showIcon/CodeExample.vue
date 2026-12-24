<template>
  <div>
    <CodeLight path="grid/filter/floating/showIcon/Demo1">
      <template #tip>
        <!--显示图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterFloatingShowIcon')">
          <div>通过 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="showIcon" /> 来设置是否显示筛选图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
