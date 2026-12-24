<template>
  <div>
    <CodeLight path="table/sort/base/Demo1">
      <template #tip>
        <!--数据排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortBase')">
          <div>通过 <ApiLink name="column" prop="sortable" /> 开启排序功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
