<template>
  <div>
    <CodeLight path="table/toolbar/custom/Demo1">
      <template #tip>
        <!--个性化设置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableToolbarCustom')">
          <div>通过 custom 启用表格个性化设置</div>
        </vxe-tip>
        <!--使用内置功能-->
        <vxe-tip status="error" :title="$t('app.compTips.tableToolbarCustomD12')">
          <div>如果使用内置功能，需要先关联表格，通过调用 connect() 方法与表格进行关联，就可以开启相关的功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
