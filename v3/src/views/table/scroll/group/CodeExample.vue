<template>
  <div>
    <CodeLight path="table/scroll/group/Demo1">
      <template #tip>
        <!--使用分组表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollGroup')">
          <div>通过 <ApiLink name="table" prop="virtual-y-config" /> 开启纵向虚拟滚动，支持分组表头</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
