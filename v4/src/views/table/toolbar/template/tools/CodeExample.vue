<template>
  <div>
    <CodeLight path="table/toolbar/template/tools/Demo1">
      <template #tip>
        <!--自定义右侧模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableToolbarTemplateTools')">
          <div>通过插槽完全自定义工具栏右侧内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
