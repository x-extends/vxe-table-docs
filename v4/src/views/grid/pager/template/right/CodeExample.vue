<template>
  <div>
    <CodeLight path="grid/pager/template/right/Demo1">
      <template #tip>
        <!--自定义右侧模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPagerTemplateRight')">
          <div>通过插槽 pagerRight 自定义分页右侧内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
