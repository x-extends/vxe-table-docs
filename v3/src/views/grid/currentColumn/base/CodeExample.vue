<template>
  <div>
    <CodeLight path="grid/currentColumn/base/Demo1">
      <template #tip>
        <!--当前列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCurrentColumnBase')">
          <div>通过设置 <ApiLink name="grid" prop="column-config" />.<ApiLink name="grid" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
