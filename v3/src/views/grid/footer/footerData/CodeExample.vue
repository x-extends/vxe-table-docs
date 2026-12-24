<template>
  <div>
    <CodeLight path="grid/footer/footerData/Demo1">
      <template #tip>
        <!--标准结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFooterFooterData')">
          <div>通过设置 <ApiLink name="grid" prop="show-footer" /> 开启表尾和 <ApiLink name="grid" prop="footer-data" /> 设置表尾数据，结构和 data 一致</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridFooterFooterDataD12')">
          <div>参数 <ApiLink name="grid" prop="footer-data" /> 和 <ApiLink name="grid" prop="data" /> 一样都是响应式的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/footer/footerData/Demo2">
      <template #tip>
        <!--多行表尾数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridFooterFooterDataD21')">
          <div>通过 <ApiLink name="grid" prop="footer-data" /> 传入多行数据，数组中的每个对象对应一行表尾</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
