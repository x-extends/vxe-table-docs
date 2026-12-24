<template>
  <div>
    <CodeLight path="grid/customEdit/rewrite/clickEdit/Demo1">
      <template #tip>
        <!--单击编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomEditRewriteClickEdit')">
          <div>放弃内置的行编辑功能，通过自定义实现点击单元格编辑功能</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomEditRewriteClickEditD12')">
          <div>放弃内置的编辑功能后，将不能使用内置的 CRUD 相关的所有方法及数据校验等功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/customEdit/rewrite/clickEdit/Demo2">
      <template #tip>
        <!--通过条件控制是否允许编辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridCustomEditRewriteClickEditD21')">
          <div>放弃内置编辑后，在自定义编辑逻辑中通过条件控制是否允许某行编辑</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCustomEditRewriteClickEditD22')">
          <div>放弃内置的编辑功能后，将不能使用内置的 CRUD 相关的所有方法及数据校验等功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
