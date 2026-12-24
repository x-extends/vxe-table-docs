<template>
  <div>
    <CodeLight path="grid/base/maxHeight/Demo1">
      <template #tip>
        <!--表格最大高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseMaxHeight')">
          <div>当一个表格高度需要自适应的时候可以设置为最大高度，通过设置 <ApiLink name="table" prop="max-height" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/maxHeight/Demo2">
      <template #tip>
        <!--表格最大高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseMaxHeightD21')">
          <div>如果设置 <ApiLink name="table" prop="max-height" />，当内容为达到最大高度时会自适应</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/maxHeight/Demo3">
      <template #tip>
        <!--表格最大高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseMaxHeightD31')">
          <div>也可以设置相对于父容器的百分比</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
