<template>
  <div>
    <CodeLight path="table/filter/floating/vxe-select/Demo1">
      <template #tip>
        <!--VxeSelect-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableFilterFloatingVxeSelect')">
          <div>通过 <ApiLink name="table" prop="floating-filter-config" /> 开启浮动筛选，使用 <code>vxe-select</code> 作为筛选输入组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
