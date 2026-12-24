<template>
  <div>
    <CodeLight path="grid/scrollbar/native/barPos/Demo1">
      <template #tip>
        <!--滚动条位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollbarNativeBarPos')">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="xConfig" />.<ApiLink name="grid" prop="position" /> 和 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="yConfig" />.<ApiLink name="grid" prop="position" /> 设置滚动条的位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
