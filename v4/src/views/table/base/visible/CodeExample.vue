<template>
  <div>
    <CodeLight path="table/base/visible/Demo1">
      <template #tip>
        <!--隐藏列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseVisible')">
          <div>通过 <ApiLink name="column" prop="visible" /> 设置列是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
