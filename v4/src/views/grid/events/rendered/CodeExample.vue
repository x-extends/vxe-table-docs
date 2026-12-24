<template>
  <div>
    <CodeLight path="grid/events/rendered/Demo1">
      <template #tip>
        <!--数据加载事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEventsRendered')">
          <div>可以通过 <ApiLink name="grid" prop="data-change" />、<ApiLink name="grid" prop="init-rendered" />、<ApiLink name="grid" prop="data-rendered" /> 等监听数据变化事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
