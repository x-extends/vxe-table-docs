<template>
  <div>
    <CodeLight path="table/scrollbar/useScrollbar/autoHide/Demo1">
      <template #tip>
        <!--自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollbarUseScrollbarAutoHide')">
          <div>通过 <ApiLink name="table" prop="scrollbar-config" />.<ApiLink name="table" prop="autoHide" /> 设置滚动条自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
