<template>
  <div>
    <CodeLight path="grid/filter/manual/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="手动触发弹出">
          <div>通过调用 <ApiLink name="grid" prop="openFilter" /> 与 <ApiLink name="grid" prop="closeFilter" /> 手动触发或关闭筛选面板</div>
        </vxe-tip>
        <vxe-tip status="success" title="补充说明">
          <div>如果是有筛选图标按钮，则弹出面板先对于筛选图标按钮居中，否则相对于单元格居中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
