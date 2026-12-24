<template>
  <div>
    <CodeLight path="table/print/base/Demo1">
      <template #tip>
        <!--打印表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tablePrintBase')">
          <div>通过调用 <ApiLink name="table" prop="print" /> 方法打印当前表格内容</div>
        </vxe-tip>
      </template>
      <!--按需加载组件-->
      <vxe-tip status="error" :title="$t('app.compTips.tablePrintBaseD12')">
        <div>如果是按需加载，打印功能需要导入 <ApiLink name="print" redirect /> 组件</div>
      </vxe-tip>
    </CodeLight>
  </div>
</template>
