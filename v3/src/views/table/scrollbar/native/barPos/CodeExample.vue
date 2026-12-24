<template>
  <div>
    <CodeLight path="table/scrollbar/native/barPos/Demo1">
      <template #tip>
        <!--滚动条位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollbarNativeBarPos')">
          <div>通过 <ApiLink name="table" prop="scrollbar-config" /> 设置滚动条的位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
