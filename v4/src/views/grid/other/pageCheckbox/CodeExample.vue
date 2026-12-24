<template>
  <div>
    <CodeLight path="grid/other/pageCheckbox/Demo1" preview-path="/resource/docsImg/table_other_page_checkbox.gif">
      <template #tip>
        <!--实现分页复选框选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherPageCheckbox')">
          <div>当使用数据分页与复选框多页勾选时，可以通过 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="reserve" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
