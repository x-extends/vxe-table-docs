<template>
  <div>
    <CodeLight path="grid/expand/keepAll/Demo1">
      <template #tip>
        <!--保持全部展开状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExpandKeepAll')">
          <div>通过 <ApiLink name="column" prop="type" />='expand' 给列指定为展开类型，配置插槽 content 自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
