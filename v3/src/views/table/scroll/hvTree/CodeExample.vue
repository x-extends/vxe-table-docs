<template>
  <div>
    <CodeLight path="table/scroll/hvTree/Demo1">
      <template #tip>
        <!--树形 + 纵向和横向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollHVTree')">
          <div>同时开启纵向与横向虚拟滚动，支持树结构层级数据</div>
        </vxe-tip>
        <!--虚拟滚动仅支持 模式-->
        <vxe-tip status="error" :title="$t('app.compTips.tableScrollHvTreeD12')">
          <div>虚拟滚动仅支持 <ApiLink name="table" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
