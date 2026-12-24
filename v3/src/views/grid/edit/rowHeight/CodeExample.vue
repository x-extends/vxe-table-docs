<template>
  <div>
    <CodeLight path="grid/edit/rowHeight/Demo1">
      <template #tip>
        <!--设置行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRowHeight')">
          <div>通过 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="height" /> 设置行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
