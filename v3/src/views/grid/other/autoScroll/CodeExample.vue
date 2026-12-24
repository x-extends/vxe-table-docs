<template>
  <div>
    <CodeLight path="grid/other/autoScroll/Demo1" preview-path="/resource/docsImg/table_other_auto_scroll.gif">
      <template #tip>
        <!--实现数据自动滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherAutoScroll')">
          <div>还可以通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="x" />.<ApiLink name="grid" prop="visible" /> 与 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="y" />.<ApiLink name="grid" prop="visible" /> 设置去掉滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
