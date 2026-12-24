<template>
  <div>
    <CodeLight path="table/base/footer/Demo1">
      <template #tip>
        <!--表尾数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseFooter')">
          <div>通过设置 <ApiLink name="table" prop="show-footer" /> 开启表尾和 <ApiLink name="table" prop="footer-data" /> 设置表尾数据，结构和 data 一致</div>
        </vxe-tip>
        <!--参数 是响应式-->
        <vxe-tip status="success" :title="$t('app.compTips.tableBaseFooterD12')">
          <div>参数 <ApiLink name="table" prop="footer-data" /> 是响应式的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/footer/Demo2">
      <template #tip>
        <!--多行表尾数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseFooterD21')">
          <div>通过 <ApiLink name="table" prop="footer-data" /> 传入数组，数组中的每个对象对应一行表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
