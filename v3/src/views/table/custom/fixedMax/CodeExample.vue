<template>
  <div>
    <CodeLight path="table/custom/fixedMax/Demo1">
      <template #tip>
        <!--冻结列最大数量限制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomFixedMax')">
          <div>默认最多只能冻结 4 列，超过数量将无法继续冻结</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/fixedMax/Demo2">
      <template #tip>
        <!--冻结列最大数量限制-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableCustomFixedMaxD21')">
          <div>通过设置 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="maxFixedSize" />=0 来取消最大冻结列数量限制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
