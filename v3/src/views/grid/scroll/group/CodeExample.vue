<template>
  <div>
    <CodeLight path="grid/scroll/group/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="分组表头">
          <div>通过 <ApiLink name="grid" prop="virtual-y-config" /> 开启纵向虚拟滚动，支持分组表头</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/scroll/group/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="横向虚拟滚动">
          <div>通过 <ApiLink name="grid" prop="virtual-x-config" /> 开启横向虚拟滚动，支持分组表头</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>当使用分组表头后，表头是不支持虚拟滚动的，应避免使用大量列头</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
