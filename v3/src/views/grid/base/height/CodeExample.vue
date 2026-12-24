<template>
  <div>
    <CodeLight path="grid/base/height/Demo1">
      <template #tip>
        <!--表格高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseHeight')">
          <div>当纵向内容过多时，固定表头就非常有用了，通过设置 <ApiLink name="table" prop="height" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
