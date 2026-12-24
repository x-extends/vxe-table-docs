<template>
  <div>
    <CodeLight path="grid/scroll/mergeBig/Demo1">
      <template #tip>
        <!--大量单元格合并-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollMergeBig')">
          <div>当通过 <ApiLink name="table" prop="merge-cells" /> 或调用函数 <ApiLink name="table" prop="setMergeCells" />、<ApiLink name="table" prop="setMergeCells" /> 来设置合并时，会自动对合并进行优化到最流畅效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
