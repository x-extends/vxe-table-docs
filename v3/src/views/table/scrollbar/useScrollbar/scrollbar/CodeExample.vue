<template>
  <div>
    <CodeLight path="table/scrollbar/useScrollbar/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollbarUseScrollbarScrollbar')">
          <div>默认是使用原生滚动条，可以通过 <ApiLink name="table" prop="use-scrollbar" /> 使用虚拟滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/scrollbar/useScrollbar/scrollbar/Demo2">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableScrollbarUseScrollbarScrollbarD21')">
          <div>通过 <ApiLink name="table" prop="scrollbar-config" />.<ApiLink name="table" prop="visible" /> 来禁用滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
