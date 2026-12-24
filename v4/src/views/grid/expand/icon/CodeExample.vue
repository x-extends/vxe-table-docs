<template>
  <div>
    <CodeLight path="grid/expand/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExpandIcon')">
          <div>通过 <ApiLink name="grid" prop="expand-config" />.<ApiLink name="grid" prop="iconOpen" /> 和 <ApiLink name="grid" prop="iconClose" /> 自定义展开、收起的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
