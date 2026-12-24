<template>
  <div>
    <CodeLight path="grid/checkbox/showReserveStatus/Demo1" preview-path="/resource/docsImg/table_checkbox_show_reserve_status.gif">
      <template #tip>
        <!--分页显示保留选中状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCheckboxShowReserveStatus')">
          <div>启用保留选中状态后，默认是每页独立状态显示，可以通过 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="showReserveStatus" /> 启用；启用后，当数据存在保留记录时，即使当前页未勾选也会显示保留选中状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
