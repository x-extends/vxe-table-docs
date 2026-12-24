<template>
  <div>
    <CodeLight path="grid/scrollbar/useScrollbar/fluentOverlay/Demo1">
      <template #tip>
        <!--悬浮滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollbarUseScrollbarFluentOverlay')">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="fluentOverlay" /> 是否启用悬浮叠加滚动条，默认细线，鼠标悬浮上去滑块变宽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/scrollbar/useScrollbar/fluentOverlay/Demo2">
      <template #tip>
        <!--配合自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridScrollbarUseScrollbarFluentOverlayD21')">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="fluentOverlay" /> 启用悬浮叠加滚动条，并结合 <ApiLink name="grid" prop="autoHide" /> 实现自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
