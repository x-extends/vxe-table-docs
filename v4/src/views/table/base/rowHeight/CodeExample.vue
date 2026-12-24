<template>
  <div>
    <CodeLight path="table/base/rowHeight/Demo1">
      <template #tip>
        <!--设置行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseRowHeight')">
          <div>修改行高，可以通过 <ApiLink name="table" prop="show-overflow" /> 和 <ApiLink name="table" prop="cell-config" />.<ApiLink name="table" prop="height" /> 修改行的高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
