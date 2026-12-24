<template>
  <div>
    <CodeLight path="grid/other/yearMonth/Demo1">
      <template #tip>
        <!--实现动态生成月份表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherYearMonth')">
          <div>通过年份选择器切换年份，动态生成对应年份的月份表头列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
