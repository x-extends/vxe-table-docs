<template>
  <div>
    <CodeLight path="table/scroll/loadData/Demo1">
      <template #tip>
        <!--函数式加载数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollLoadData')">
          <div>当数据量达到上万时，通过数据双向绑定将会影响性能，可以通过调用 <ApiLink name="table" prop="loadData" /> 或者 <ApiLink name="table" prop="reloadData" /> 来加载数据</div>
        </vxe-tip>
        <!--动态加载数据方法-->
        <vxe-tip status="success" :title="$t('app.compTips.tableScrollLoadDataD12')">
          <div><ApiLink name="table" prop="loadData" /> 或者 <ApiLink name="table" prop="reloadData" /> 都是用来动态加载数据的，会叠加缓存，，区别就是 <ApiLink name="table" prop="reloadData" /> 会清除缓存、重置状态，比如筛选、排序、滚动条等。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
