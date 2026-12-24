<template>
  <div>
    <CodeLight path="table/base/titleSuffix/Demo1">
      <template #tip>
        <!--标题后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseTitleSuffix')">
          <div>通过 <ApiLink name="column" prop="title-suffix" /> 设置列头标题的后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
