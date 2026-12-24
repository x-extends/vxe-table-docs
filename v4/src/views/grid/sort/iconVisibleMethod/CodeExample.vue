<template>
  <div>
    <CodeLight path="grid/sort/iconVisibleMethod/Demo1">
      <template #tip>
        <!--排序图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortIconVisibleMethod')">
          <div>通过 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="showIcon" /> 可以显示与隐藏全部排序按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/sort/iconVisibleMethod/Demo2">
      <template #tip>
        <!--排序图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridSortIconVisibleMethodD21')">
          <div>通过 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="iconVisibleMethod" /> 可以精确控制指定列的显示与隐藏排序按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
