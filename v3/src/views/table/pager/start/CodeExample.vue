<template>
  <div>
    <CodeLight path="table/pager/start/Demo1">
      <template #tip>
        <!--自定义序号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tablePagerStart')">
          <div>通过设置 <ApiLink name="table" prop="seq-config" />.<ApiLink name="table" prop="seqMethod" /> 自定义序号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
