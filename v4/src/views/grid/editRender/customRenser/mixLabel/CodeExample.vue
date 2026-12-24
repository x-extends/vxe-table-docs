<template>
  <div>
    <CodeLight path="grid/editRender/customRenser/mixLabel/Demo1">
      <template #tip>
        <!--渲染器组合使用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRenderCustomRenserMixLabel')">
          <div>一般场景下 <ApiLink name="column" prop="edit-render" /> 编辑表格渲染器和查看表格 <ApiLink name="column" prop="cell-render" /> 渲染器都是单独使用，也可以灵活搭配组合使用，各自负责对应的功能；例如一个用于渲染器编辑状态单元格，一个用于渲染查看状态单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
