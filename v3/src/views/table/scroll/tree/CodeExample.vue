<template>
  <div>
    <CodeLight path="table/scroll/tree/Demo1">
      <template #tip>
        <!--树形 + 纵向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollTree')">
          <div>启用纵向虚拟滚动，与虚拟列表行为完全一致，区别是需要设置 <ApiLink name="table" prop="transform" /> 开启自动将列表转成树结构</div>
        </vxe-tip>
        <!--虚拟滚动仅支持 模式-->
        <vxe-tip status="error" :title="$t('app.compTips.tableScrollTreeD12')">
          <div>虚拟滚动仅支持 <ApiLink name="table" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
