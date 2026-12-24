<template>
  <div>
    <CodeLight path="table/custom/checkMethod/Demo1">
      <template #tip>
        <!--禁用操作操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomCheckMethod')">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="checkMethod" /> 来控制是否允许勾选个性化设置的操作列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
