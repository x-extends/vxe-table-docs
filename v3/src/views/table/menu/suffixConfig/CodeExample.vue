<template>
  <div>
    <CodeLight path="table/menu/suffixConfig/Demo1">
      <template #tip>
        <!--自定义后缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableMenuSuffixConfig')">
          <div>通过 <ApiLink name="table" prop="suffix-config" /> 参数来配置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
