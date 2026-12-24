<template>
  <div>
    <CodeLight path="grid/events/click/Demo1">
      <template #tip>
        <!--点击/双击事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEventsClick')">
          <div>可以通过 <ApiLink name="table" prop="cell-click" />、<ApiLink name="table" prop="cell-dblclick" /> 监听单元格的点击、行点击事件，双击事件等事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
