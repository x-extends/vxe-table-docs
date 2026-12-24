<template>
  <div>
    <CodeLight path="grid/pager/start/Demo1">
      <template #tip>
        <!--自定义序号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPagerStart')">
          <div>通过设置 <ApiLink name="grid" prop="seq-config" />.<ApiLink name="grid" prop="seqMethod" /> 自定义序号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
