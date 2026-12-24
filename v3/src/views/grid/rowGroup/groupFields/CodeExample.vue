<template>
  <div>
    <CodeLight path="grid/rowGroup/groupFields/Demo1">
      <template #tip>
        <!--按多字个列进行分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupGroupFields')">
          <div>通过配置 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="groupFields" /> 指定按多个字段分组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
