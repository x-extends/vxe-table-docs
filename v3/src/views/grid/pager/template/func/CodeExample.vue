<template>
  <div>
    <CodeLight path="grid/pager/template/func/Demo1">
      <template #tip>
        <!--自定义功能模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPagerTemplateFunc')">
          <div>通过 pagerHome、pagerPrevJump、pagerPrevPage、pagerNumber、pagerNextPage、pagerNextJump、pagerEnd 等分页插槽自定义分页功能模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
