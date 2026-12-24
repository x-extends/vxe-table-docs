<template>
  <div>
    <CodeLight path="grid/expand/customSeq/Demo1">
      <template #tip>
        <!--序号列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExpandCustomSeq')">
          <div>如果希望展开按钮和序号一起，<ApiLink name="column" prop="type" /> 被占用后可以通过 <ApiLink name="column" prop="field" /> 来实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
