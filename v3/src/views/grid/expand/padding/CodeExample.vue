<template>
  <div>
    <CodeLight path="grid/expand/padding/Demo1">
      <template #tip>
        <!--展开容器内间距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExpandPadding')">
          <div>通过 expand-config.padding 设置展开容器的内间距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/padding/Demo2">
      <template #tip>
        <!--通过样式设置内间距-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExpandPaddingD21')">
          <div>直接在展开内容模板中通过样式设置内间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
