<template>
  <div>
    <CodeLight path="grid/proxy/footer/Demo1">
      <template #tip>
        <!--集成表尾查询-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxyFooter')">
          <div>通过 <ApiLink name="grid" prop="proxy-config" />.<ApiLink name="grid" prop="ajax" />.queryFooter 配置查询表尾接口</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
