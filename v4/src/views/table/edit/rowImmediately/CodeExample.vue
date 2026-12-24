<template>
  <div>
    <CodeLight path="table/edit/rowImmediately/Demo1">
      <template #tip>
        <!--实现行字段的合计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditRowImmediately')">
          <div>通过自定义插槽来实现行的合计功能，数据发生变化时实时响应的</div>
        </vxe-tip>
        <!--实时更新是非常糟糕的做法-->
        <vxe-tip status="error" :title="$t('app.compTips.tableEditRowImmediatelyD12')">
          <div>实时更新是非常糟糕的做法，运算量越大卡顿就越久，建议通过定义合计字段，通过数据去修改对应的字段才是最稳的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
