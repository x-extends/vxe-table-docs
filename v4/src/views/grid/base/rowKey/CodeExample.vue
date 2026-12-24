<template>
  <div>
    <CodeLight path="grid/base/rowKey/Demo1">
      <template #tip>
        <!--行主键-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseRowKey')">
          <div>通过 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="keyField" /> 来设置，表格的每一行都必须存在行唯一主键，如果不存则自动生成.</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/rowKey/Demo2">
      <template #tip>
        <!--行主键-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseRowKeyD21')">
          <div>自定义行主键生成逻辑，生成规则可以通过 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="createKeyMethod" /> 来自定义，也可以全局定义。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
