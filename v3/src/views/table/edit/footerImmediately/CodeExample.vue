<template>
  <div>
    <CodeLight path="table/edit/footerImmediately/Demo1" preview-path="/resource/docsImg/table_edit_footer_Immediately.gif">
      <template #tip>
        <!--实现表尾实时合计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditFooterImmediately')">
          <div>通过表尾来实现合计功能，数据发生变化时实时统计</div>
          <div>如果是内置的渲染器，可以设置 <ApiLink name="column" prop="immediate" /> 属性和相关事件去实时更新</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
