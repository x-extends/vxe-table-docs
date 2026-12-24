<template>
  <div>
    <CodeLight path="table/filter/remote/Demo1">
      <template #tip>
        <!--服务端筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableFilterRemote')">
          <div>配置 <ApiLink name="table" prop="filter-config" />.<ApiLink name="table" prop="remote" /> 和 <ApiLink name="table" prop="filter-change" /> 事件，实现服务端筛选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
