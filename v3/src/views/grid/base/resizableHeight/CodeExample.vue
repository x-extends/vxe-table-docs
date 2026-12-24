<template>
  <div>
    <CodeLight path="grid/base/resizableHeight/Demo1">
      <template #tip>
        <!--拖拽调整行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseHeaderResizableHeight')">
          <div>通过设置 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="resizable" /> 和 <ApiLink name="column" prop="row-resize" /> 属性启用行高拖动功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/resizableHeight/Demo2">
      <template #tip>
        <!--纵向滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseResizableHeightD21')">
          <div>行高拖动调整后超出容器高度时会出现纵向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
