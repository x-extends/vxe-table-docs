<template>
  <div>
    <CodeLight path="table/base/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseLoading')">
          <div>通过设置 <ApiLink name="table" prop="loading" /> 属性可以使用自带的加载效果</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/loading/Demo2">
      <template #tip>
        <!--加载中图标及文字-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseLoadingD21')">
          <div>通过 <ApiLink name="table" prop="loading-config" /> 的 <code>icon</code>、<code>text</code> 自定义加载中的图标和提示文字</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/loading/Demo3">
      <template #tip>
        <!--加载中插槽-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseLoadingD31')">
          <div>通过 <code>#loading</code> 插槽自定义加载中的展示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
