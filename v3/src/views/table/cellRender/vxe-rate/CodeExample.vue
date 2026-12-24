<template>
  <div>
    <CodeLight path="table/cellRender/vxe-rate/Demo1">
      <template #tip>
        <!--VxeRate 评分-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCellRenderVxeRate')">
          <div>查看 <ApiLink name="rate" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
