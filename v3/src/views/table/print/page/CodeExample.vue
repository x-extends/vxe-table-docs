<template>
  <div>
    <CodeLight path="table/print/page/Demo1">
      <template #tip>
        <!--实现将表格切割为多页打印-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tablePrintPage')">
          <div>使用打印组件，可以轻松实现各种各种自定义打印，需要算好每一页的数量，然后按页分割</div>
        </vxe-tip>
        <!--按需加载组件-->
        <vxe-tip status="error" :title="$t('app.compTips.tablePrintPageD12')">
          <div>如果是按需加载，需要导入 <ApiLink name="print" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
