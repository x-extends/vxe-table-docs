<template>
  <div>
    <CodeLight path="grid/form/template/Demo1">
      <template #tip>
        <!--自定义表单插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFormTemplate')">
          <div>如果遇到复杂场景时，也可以通过插槽自定义实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
