<template>
  <div>
    <CodeLight path="table/sort/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortTrigger')">
          <div>通过配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="trigger" /> 设置触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
