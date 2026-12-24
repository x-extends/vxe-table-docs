<template>
  <div>
    <CodeLight path="grid/print/page/Demo1">
      <template #tip>
        <!--实现将表格切割为多页打印-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintPage')">
          <div>使用打印组件，可以轻松实现各种各种自定义打印，需要算好每一页的数量，然后按页分割</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridPrintPageD12')">
          <div>如果是按需加载，打印功能需要导入 <ApiLink name="print" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/print/page/Demo2">
      <template #tip>
        <!--实现将表格切割为多页打印-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridPrintPageD21')">
          <div>只在第一页显示表头，其余页不显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
