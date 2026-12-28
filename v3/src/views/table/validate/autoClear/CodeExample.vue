<template>
  <div>
    <CodeLight path="table/validate/autoClear/Demo1" preview-path="/resource/docsImg/table_validate_autoClear1.gif">
      <template #tip>
        <!--自动清除校验-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableValidateAutoClear')">
          <div>当点击表格之外时，默认会自动清除校验状态，可以通过 <ApiLink name="table" prop="valid-config" />.<ApiLink name="table" prop="msgMode" />='full' 开启同时显示多个错误提示模式，并配合 <ApiLink name="table" prop="valid-config" />.<ApiLink name="table" prop="autoClear" /> 关闭自动清除校验状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/validate/autoClear/Demo2" preview-path="/resource/docsImg/table_validate_autoClear2.gif">
      <template #tip>
        <!--实现强制编辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableValidateAutoClearD21')">
          <div>默认不会强制用户编辑，如果希望校验不通过时强制用户完成编辑，可以通过 <ApiLink name="table" prop="edit-config" />.<ApiLink name="table" prop="trigger" />=manual 开启手动编辑模式，并配合 <ApiLink name="table" prop="edit-config" />.<ApiLink name="table" prop="autoClear" /> 关闭自动清除来实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
