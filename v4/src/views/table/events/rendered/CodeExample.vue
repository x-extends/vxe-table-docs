<template>
  <div>
    <CodeLight path="table/events/rendered/Demo1">
      <template #tip>
        <!--数据加载事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEventsRendered')">
          <div>可以通过 <ApiLink name="table" prop="data-change" />、<ApiLink name="table" prop="init-rendered" />、<ApiLink name="table" prop="data-rendered" /> 等监听数据变化事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
