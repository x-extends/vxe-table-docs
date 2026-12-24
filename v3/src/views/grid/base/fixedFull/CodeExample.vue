<template>
  <div>
    <CodeLight path="grid/base/fixedFull/Demo1">
      <template #tip>
        <!--冻结表头和列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseFixedFull')">
          <div>横纵内容过多时，同时固定列和表头</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/fixedFull/Demo2">
      <template #tip>
        <!--冻结表头和列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseFixedFullD21')">
          <div>固定列建议设置 <ApiLink name="table" prop="show-overflow" /> 该值，禁用自动换行，大幅提升渲染速度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/fixedFull/Demo3">
      <template #tip>
        <!--冻结表头和列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseFixedFullD31')">
          <div><span>分组表头<span class="red">（注：固定列必须按组进行设置）</span></span></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
