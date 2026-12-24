<template>
  <div>
    <CodeLight path="grid/filter/floating/remote/Demo1">
      <template #tip>
        <!--服务端筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterFloatingRemote')">
          <div>配置 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="remote" /> 和 <ApiLink name="grid" prop="filter-change" /> 与 <ApiLink name="grid" prop="clear-all-filter" /> 事件，实现服务端筛选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
