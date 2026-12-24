<template>
  <div>
    <CodeLight path="table/base/resizable/Demo1">
      <template #tip>
        <!--拖拽调整列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseHeaderResizable')">
          <div>通过设置 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="resizable" /> 属性启用列宽拖动功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/resizable/Demo2">
      <template #tip>
        <!--横向滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseResizableD21')">
          <div>列宽拖动调整后超出容器宽度时会出现横向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
