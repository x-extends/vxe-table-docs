<template>
  <div>
    <CodeLight path="grid/base/rowHeight/Demo1">
      <template #tip>
        <!--设置行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseRowHeight')">
          <div>修改行高，可以通过 <ApiLink name="table" prop="show-overflow" /> 和 <ApiLink name="table" prop="cell-config" />.<ApiLink name="table" prop="height" /> 修改行的高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
