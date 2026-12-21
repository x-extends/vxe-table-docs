<template>
  <div>
    <CodeLight path="grid/scrollbar/useScrollbar/fluentOverlay/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="悬浮滚动条">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="fluent-overlay" /> 是否启用悬浮叠加滚动条，默认细线，鼠标悬浮上去滑块变宽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/scrollbar/useScrollbar/fluentOverlay/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="配合自动隐藏">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="fluentOverlay" /> 启用悬浮叠加滚动条，并结合 <ApiLink name="grid" prop="autoHide" /> 实现自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
