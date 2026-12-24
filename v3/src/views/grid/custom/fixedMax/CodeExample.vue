<template>
  <div>
    <CodeLight path="grid/custom/fixedMax/Demo1">
      <template #tip>
        <!--冻结列最大数量限制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomFixedMax')">
          <div>默认最多只能冻结 4 列，超过数量将无法继续冻结</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/fixedMax/Demo2">
      <template #tip>
        <!--冻结列最大数量限制-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomFixedMaxD21')">
          <div>通过设置 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="maxFixedSize" />=0 来取消最大冻结列数量限制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
