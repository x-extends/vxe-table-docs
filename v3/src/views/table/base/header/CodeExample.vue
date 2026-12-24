<template>
  <div>
    <CodeLight path="table/base/header/Demo1">
      <template #tip>
        <!--隐藏表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseHeader')">
          <div>隐藏头部，通过设置 <ApiLink name="column" prop="show-header" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/header/Demo2">
      <template #tip>
        <!--头部-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseHeaderD21')">
          <div>通过动态修改 <ApiLink name="table" prop="show-header" /> 控制表头的显示或隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
