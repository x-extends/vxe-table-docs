<template>
  <div>
    <CodeLight path="table/footer/showFooter/Demo1">
      <template #tip>
        <!--是否启用表尾-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableFooterShowFooter')">
          <div>通过设置 <ApiLink name="table" prop="show-footer" /> 开启表尾或关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
