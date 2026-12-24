<template>
  <div>
    <CodeLight path="grid/sort/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortTrigger')">
          <div>通过配置 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="trigger" /> 设置触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
