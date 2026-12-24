<template>
  <div>
    <CodeLight path="grid/scroll/group/Demo1">
      <template #tip>
        <!--使用分组表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollGroup')">
          <div>通过 <ApiLink name="grid" prop="virtual-y-config" /> 开启纵向虚拟滚动，支持分组表头</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/scroll/group/Demo2">
      <template #tip>
        <!--横向虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridScrollGroupD21')">
          <div>通过 <ApiLink name="grid" prop="virtual-x-config" /> 开启横向虚拟滚动，支持分组表头</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollGroupD22')">
          <div>当使用分组表头后，表头是不支持虚拟滚动的，应避免使用大量列头</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
