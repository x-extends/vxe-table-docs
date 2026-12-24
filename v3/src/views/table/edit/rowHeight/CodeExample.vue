<template>
  <div>
    <CodeLight path="table/edit/rowHeight/Demo1">
      <template #tip>
        <!--设置行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditRowHeight')">
          <div>通过 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="height" /> 设置行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
