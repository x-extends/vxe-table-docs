<template>
  <div>
    <CodeLight path="grid/base/minWidth/Demo1">
      <template #tip>
        <!--设置小列列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseMinWidth')">
          <div>列最小宽度，通过设置 <ApiLink name="column" prop="min-width" /> 参数，对于需要限制最小宽时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
