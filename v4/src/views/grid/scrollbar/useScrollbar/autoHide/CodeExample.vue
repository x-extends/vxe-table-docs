<template>
  <div>
    <CodeLight path="grid/scrollbar/useScrollbar/autoHide/Demo1">
      <template #tip>
        <!--自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollbarUseScrollbarAutoHide')">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="autoHide" /> 设置滚动条自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
