<template>
  <div>
    <CodeLight path="table/expand/padding/Demo1">
      <template #tip>
        <!--展开容器内间距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExpandPadding')">
          <div>通过 expand-config.padding 设置展开容器的内间距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/expand/padding/Demo2">
      <template #tip>
        <!--内间距-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableExpandPaddingD21')">
          <div>不使用内置内间距时，可以在展开内容插槽中通过样式自定义内间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
