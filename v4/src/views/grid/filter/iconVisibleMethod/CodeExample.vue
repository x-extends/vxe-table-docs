<template>
  <div>
    <CodeLight path="grid/filter/iconVisibleMethod/Demo1">
      <template #tip>
        <!--显示隐藏图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterIconVisibleMethod')">
          <div>通过 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="iconVisibleMethod" /> 可以精确控制指定列的显示与隐藏筛选按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
