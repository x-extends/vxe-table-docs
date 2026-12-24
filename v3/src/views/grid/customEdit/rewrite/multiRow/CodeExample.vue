<template>
  <div>
    <CodeLight path="grid/customEdit/rewrite/multiRow/Demo1" preview-path="/resource/docsImg/table_edit_custom_multi_row.gif">
      <template #tip>
        <!--按钮编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomEditRewriteMultiRow')">
          <div>放弃内置的行编辑功能，通过自定义实现多行编辑功能</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomEditRewriteMultiRowD12')">
          <div>放弃内置的编辑功能后，将不能使用内置的 CRUD 相关的所有方法及数据校验等功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/customEdit/rewrite/multiRow/Demo2">
      <template #tip>
        <!--通过条件控制是否允许编辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomEditRewriteMultiRowD21')">
          <div>放弃内置编辑后，在自定义多行编辑逻辑中通过条件控制是否允许某行编辑</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomEditRewriteMultiRowD22')">
          <div>放弃内置的编辑功能后，将不能使用内置的 CRUD 相关的所有方法及数据校验等功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
