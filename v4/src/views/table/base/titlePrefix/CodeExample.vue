<template>
  <div>
    <CodeLight path="table/base/titlePrefix/Demo1">
      <template #tip>
        <!--标题前缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseTitlePrefix')">
          <div>通过 <ApiLink name="column" prop="title-prefix" /> 设置列头标题的前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
