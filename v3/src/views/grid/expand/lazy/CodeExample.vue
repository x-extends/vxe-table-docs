<template>
  <div>
    <CodeLight path="grid/expand/lazy/Demo1">
      <template #tip>
        <!--懒加载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExpandLazy')">
          <div>展开行的懒加载，通过配置 <ApiLink name="grid" prop="expand-config" />={<ApiLink name="grid" prop="lazy" />, <ApiLink name="grid" prop="loadMethod" />} 加载方法来开启展开行的懒加载，会在展开时触发加载一次</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
