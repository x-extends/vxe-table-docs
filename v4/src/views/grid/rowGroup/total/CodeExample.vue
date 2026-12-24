<template>
  <div>
    <CodeLight path="grid/rowGroup/total/Demo1">
      <template #tip>
        <!--显示分组统计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupTotal')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="showTotal" /> 显示分组统计</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/total/Demo2">
      <template #tip>
        <!--显示分组统计-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupTotalD21')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="totalMethod" /> 自定义分组统计值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
