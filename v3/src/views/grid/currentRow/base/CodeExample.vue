<template>
  <div>
    <CodeLight path="grid/currentRow/base/Demo1">
      <template #tip>
        <!--当前行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCurrentRowBase')">
          <div>通过设置 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
