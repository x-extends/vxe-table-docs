<template>
  <div>
    <CodeLight path="grid/rowGroup/product1/Demo1">
      <template #tip>
        <!--实现产品分组列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupProduct1')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" /> 根据产品大类进行分组展示，并自定义分组内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
