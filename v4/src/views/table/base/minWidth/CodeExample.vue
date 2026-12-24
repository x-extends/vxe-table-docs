<template>
  <div>
    <CodeLight path="table/base/minWidth/Demo1">
      <template #tip>
        <!--设置最小列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseMinWidth')">
          <div>列最小宽度，通过设置 <ApiLink name="column" prop="min-width" /> 参数，对于需要限制最小宽时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
