<template>
  <div>
    <CodeLight path="grid/events/ready/Demo1">
      <template #tip>
        <!--准备就绪-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEventsReady')">
          <div>可以通过 <ApiLink name="grid" prop="ready" /> 在表格准备就绪后调用相关的方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
