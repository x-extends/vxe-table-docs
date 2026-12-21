<template>
  <div>
    <CodeLight path="grid/other/scrollTo/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="定位行、定位列">
          <div>通过调用 <ApiLink name="grid" prop="scrollToRow" /> 或 <ApiLink name="grid" prop="scrollToColumn" /> 滚动到对应的单元格。该功能对于很多场景都非常有用，调用定位可以使单元格始终保持在表格的可视区内。</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>如果不定行高的虚拟滚动，由于滚动过程才渲染，调用定位时会有一定的偏差，可以多调用用一次提高准确度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/other/scrollTo/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="虚拟滚动启用后">
          <div>启用纵向和横向虚拟滚动后，通过 <ApiLink name="grid" prop="scrollToRow" /> 或 <ApiLink name="grid" prop="scrollToColumn" /> 定位到指定行列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
