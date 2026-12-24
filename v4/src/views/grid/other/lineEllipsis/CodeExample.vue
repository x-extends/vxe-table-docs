<template>
  <div>
    <CodeLight path="grid/other/lineEllipsis/Demo1">
      <template #tip>
        <!--实现多行文本溢出省略-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherLineEllipsis')">
          <div>实现 3 行文本溢出隐藏，支持自定义行数</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridOtherLineEllipsisD12')">
          <div>该方式不支持自动显示溢出文本提示，可以配合 <ApiLink name="grid" prop="tooltip-config" />.<ApiLink name="grid" prop="showAll" /> 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
