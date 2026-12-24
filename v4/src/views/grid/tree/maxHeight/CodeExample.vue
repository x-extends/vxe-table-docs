<template>
  <div>
    <CodeLight path="grid/tree/maxHeight/Demo1">
      <template #tip>
        <!--表格最大高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeMaxHeight')">
          <div>当一个表格高度需要自适应的时候可以通过 <ApiLink name="grid" prop="max-height" /> 设置为最大高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
