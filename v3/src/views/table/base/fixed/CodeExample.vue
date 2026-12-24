<template>
  <div>
    <CodeLight path="table/base/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseFixed')">
          <div>冻结列，通过设置 <ApiLink name="column" prop="fixed" />=left|right 来启用冻结列</div>
          <div>当横向内容过多时，将列冻结在左右两侧</div>
        </vxe-tip>
        <!--冻结列建议设置 该值-->
        <vxe-tip status="error" :title="$t('app.compTips.tableBaseFixedD12')">
          <div>冻结列建议设置 <ApiLink name="table" prop="show-overflow" /> 该值，启用优化模式大幅提升渲染速度，亦可防止冻结列里面的组件重复渲染等问题</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/fixed/Demo2">
      <template #tip>
        <!--冻结分组表头-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseFixedD21')">
          <div>通过给分组内所有列设置 <ApiLink name="column" prop="fixed" /> 实现冻结分组表头，冻结分组时需按组整体设置</div>
        </vxe-tip>
        <!--冻结分组-->
        <vxe-tip status="error" :title="$t('app.compTips.tableBaseFixedD22')">
          <div>冻结分组时，必须按照每一组进行冻结</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
