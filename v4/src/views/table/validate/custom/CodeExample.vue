<template>
  <div>
    <CodeLight path="table/validate/custom/Demo1">
      <template #tip>
        <!--自定义校验规则-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableValidateCustom')">
          <div>支持同步/异步自定义方法校验，自定义校验比较灵活，适合用于多字段组合校验。如果是异步时，并发校验的先后顺序是不确定的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
