<template>
  <div>
    <CodeLight path="table/scrollbar/useScrollbar/scrollbar/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="虚拟滚动条">
          <div>默认是使用原生滚动条，可以通过 <ApiLink name="table" prop="use-scrollbar" /> 使用虚拟滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/scrollbar/useScrollbar/scrollbar/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="使用滚动条">
          <div>通过 <ApiLink name="table" prop="scrollbar-config" />.<ApiLink name="table" prop="visible" /> 来禁用滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
