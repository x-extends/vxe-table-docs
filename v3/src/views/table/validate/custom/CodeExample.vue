<template>
  <div>
    <CodeLight path="table/validate/custom/Demo1">
      <template #tip>
        <!--自定义校验规则-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableValidateCustom')">
          <div>支持同步/异步自定义方法校验，自定义校验比较灵活，适合用于多字段组合校验。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableValidateCustomD12')">
          <div>如果是异步时，并发校验的先后顺序是不确定的，不建议使用异步校验</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/validate/custom/Demo2">
      <template #tip>
        <!--单元格编辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableValidateCustomD21')">
          <div>单元格编辑模式下使用自定义校验方法，支持同步或异步校验</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
