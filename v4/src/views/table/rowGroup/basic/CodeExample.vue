<template>
  <div>
    <CodeLight path="table/rowGroup/basic/Demo1">
      <template #tip>
        <!--行分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowGroupBasic')">
          <div>通过配置 <ApiLink name="table" prop="aggregate-config" />.<ApiLink name="table" prop="groupFields" /> 指定分组字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
