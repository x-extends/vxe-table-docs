<template>
  <div>
    <CodeLight path="grid/scrollbar/native/barVisible/Demo1">
      <template #tip>
        <!--是否显示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollbarNativeBarVisible')">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="visible" /> 来禁用滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
