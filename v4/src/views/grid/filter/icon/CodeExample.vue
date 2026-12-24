<template>
  <div>
    <CodeLight path="grid/filter/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterIcon')">
          <div>通过 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="iconNone" /> 和 <ApiLink name="grid" prop="iconMatch" /> 自定义筛选按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
