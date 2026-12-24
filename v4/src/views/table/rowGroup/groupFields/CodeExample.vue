<template>
  <div>
    <CodeLight path="table/rowGroup/groupFields/Demo1">
      <template #tip>
        <!--按多字个列进行分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowGroupGroupFields')">
          <div>通过配置 <ApiLink name="table" prop="aggregate-config" />.<ApiLink name="table" prop="groupFields" /> 指定按多个字段分组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
