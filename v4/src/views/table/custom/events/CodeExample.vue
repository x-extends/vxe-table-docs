<template>
  <div>
    <CodeLight path="table/custom/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomEvents')">
          <div>监听个性化设置 <ApiLink name="table" prop="custom" /> 事件，可以实现某些场景逻辑处理</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
