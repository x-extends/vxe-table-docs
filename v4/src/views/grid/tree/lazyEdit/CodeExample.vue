<template>
  <div>
    <CodeLight path="grid/tree/lazyEdit/Demo1">
      <template #tip>
        <!--懒加载 - 可编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeLazyEdit')">
          <div>通过 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="lazy" /> 开启树节点懒加载，同时在编辑插槽中实现行内编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
