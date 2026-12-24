<template>
  <div>
    <CodeLight path="grid/base/header/Demo1">
      <template #tip>
        <!--隐藏表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseHeader')">
          <div>隐藏头部，通过设置 <ApiLink name="grid" prop="show-header" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/header/Demo2">
      <template #tip>
        <!--显示/隐藏头部-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseHeaderD21')">
          <div>通过动态修改 <ApiLink name="grid" prop="show-header" /> 控制表头的显示或隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
