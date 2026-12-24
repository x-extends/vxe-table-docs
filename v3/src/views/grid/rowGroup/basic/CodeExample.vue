<template>
  <div>
    <CodeLight path="grid/rowGroup/basic/Demo1">
      <template #tip>
        <!--行分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupBasic')">
          <div>通过配置 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="groupFields" /> 指定分组字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
