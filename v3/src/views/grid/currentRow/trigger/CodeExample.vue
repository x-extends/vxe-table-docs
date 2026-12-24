<template>
  <div>
    <CodeLight path="grid/currentRow/trigger/Demo1">
      <template #tip>
        <!--手动触发-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCurrentRowTrigger')">
          <div>使用 <ApiLink name="grid" prop="current-row-config" />.<ApiLink name="grid" prop="trigger" /> 来设置手动模式。配合 <ApiLink name="grid" prop="setCurrentRow" /> 方法来手动控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
