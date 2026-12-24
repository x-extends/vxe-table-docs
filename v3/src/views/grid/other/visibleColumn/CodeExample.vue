<template>
  <div>
    <CodeLight path="grid/other/visibleColumn/Demo1">
      <template #tip>
        <!--操作列的显示隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherVisibleColumn')">
          <div>通过调用 <ApiLink name="grid" prop="showColumn" />,<ApiLink name="grid" prop="hideColumn" /> 方法操作列的显示与隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
