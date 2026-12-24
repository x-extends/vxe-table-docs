<template>
  <div>
    <CodeLight path="grid/scrollbar/useScrollbar/barWidth/Demo1">
      <template #tip>
        <!--滚动条宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollbarUseScrollbarBarWidth')">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="width" /> 或者 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="height" /> 设置任意一个都会同步滚动条宽度和高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
