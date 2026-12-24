<template>
  <div>
    <CodeLight path="table/scrollbar/useScrollbar/position/Demo1">
      <template #tip>
        <!--显示位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollbarUseScrollbarPosition')">
          <div>通过 <ApiLink name="table" prop="scrollbar-config" />.<ApiLink name="table" prop="xConfig" />.<ApiLink name="table" prop="position" /> 和 <ApiLink name="table" prop="scrollbar-config" />.<ApiLink name="table" prop="yConfig" />.<ApiLink name="table" prop="position" /> 设置滚动条显示位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
