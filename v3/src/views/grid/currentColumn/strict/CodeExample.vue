<template>
  <div>
    <CodeLight path="grid/currentColumn/strict/Demo1">
      <template #tip>
        <!--可取消-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCurrentColumnStrict')">
          <div>通过设置 <ApiLink name="grid" prop="current-column-config" />.<ApiLink name="grid" prop="strict" />=false 允许取消选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
