<template>
  <div>
    <CodeLight path="grid/other/autoIncrement/Demo1">
      <template #tip>
        <!--实现数据定时更新-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherAutoIncrement')">
          <div>应该避免绑定过大的数据，避免加载大量数据时卡顿，可以对数据做个最大可显示数量限制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
