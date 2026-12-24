<template>
  <div>
    <CodeLight path="grid/menu/className/Demo1">
      <template #tip>
        <!--自定义样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridMenuClassName')">
          <div>通过 <ApiLink name="grid" prop="menu-config" />.<ApiLink name="grid" prop="className" /> 给元素添加 class 来自定义样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
