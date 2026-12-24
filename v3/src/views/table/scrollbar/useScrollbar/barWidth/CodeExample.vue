<template>
  <div>
    <CodeLight path="table/scrollbar/useScrollbar/barWidth/Demo1">
      <template #tip>
        <!--滚动条宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollbarUseScrollbarBarWidth')">
          <div>通过 <ApiLink name="table" prop="scrollbar-config" />.<ApiLink name="table" prop="width" /> 或者 <ApiLink name="table" prop="scrollbar-config" />.<ApiLink name="table" prop="height" /> 设置任意一个都会同步滚动条宽度和高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
