<template>
  <div>
    <CodeLight path="grid/base/style/Demo1">
      <template #tip>
        <!--单元格样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseStyle')">
          <div>行的颜色、单元格样式，表头的样式、表尾的样式、全部都可以完全自定义，通过设置 <ApiLink name="table" prop="cell-class-name" />、<ApiLink name="table" prop="header-cell-class-name" />、<ApiLink name="table" prop="row-class-name" /> ...等参数</div>
          <div><span class="red">（注：当自定义样式之后可能会覆盖表格的样式，比如选中行..等，记得自行处理好相关样式）</span></div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/style/Demo2">
      <template #tip>
        <!--单元格样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseStyleD21')">
          <div>通过 <ApiLink name="table" prop="cell-click" /> 事件点击改变颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
