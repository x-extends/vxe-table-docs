<template>
  <div>
    <CodeLight path="grid/rowGroup/contentMethod/Demo1">
      <template #tip>
        <!--自定义分组内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupContentMethod')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="contentMethod" /> 自定义分组内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/contentMethod/Demo2">
      <template #tip>
        <!--显示分组统计-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupContentMethodD21')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="showTotal" /> 显示分组统计，并通过 contentMethod、totalMethod 自定义分组内容与统计内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
