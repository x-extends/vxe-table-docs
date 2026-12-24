<template>
  <div>
    <CodeLight path="grid/base/padding/Demo1">
      <template #tip>
        <!--单元格边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBasePadding')">
          <div>单元格默认是有边距的，通过设置 <ApiLink name="grid" prop="padding" /> 参数设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
