<template>
  <div>
    <CodeLight path="table/custom/defHide/Demo1" preview-path="/resource/docsImg/table_custom_def_hide.gif">
      <template #tip>
        <!--默认隐藏列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCustomDefHide')">
          <div>通过 <ApiLink name="column" prop="visible" /> 设置列默认隐藏，可以通过自定义勾选显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
