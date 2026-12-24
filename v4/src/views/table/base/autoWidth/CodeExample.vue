<template>
  <div>
    <CodeLight path="table/base/autoWidth/Demo1">
      <template #tip>
        <!--自适应列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseAutoWidth')">
          <div>当值设置为 <ApiLink name="column" prop="width" />='auto' | <ApiLink name="column" prop="min-width" />='auto' 时可以根据内容自适应宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/autoWidth/Demo2">
      <template #tip>
        <!--自适应列宽-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseAutoWidthD21')">
          <div>使用 <ApiLink name="column" prop="min-width" />='auto' 方式可以避免宽度不够时不会自动铺满表格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/autoWidth/Demo3">
      <template #tip>
        <!--自适应列宽-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseAutoWidthD31')">
          <div>对于某些场景，如果希望只对单元格进行自适应列宽，而列头保持自动换行不做设置，可以通过 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="auto-options" /> 来控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
