<template>
  <div>
    <CodeLight path="grid/merge/filter/Demo1">
      <template #tip>
        <!--与筛选同时使用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridMergeFilter')">
          <div>当筛选后，临时合并的行与列都发生变化，临时合并被自动清除，需要重新赋值 <ApiLink name="grid" prop="merge-cells" /> 更新合并状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
