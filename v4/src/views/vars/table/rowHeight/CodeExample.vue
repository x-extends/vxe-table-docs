<template>
  <div>
    <CodeLight path="vars/table/rowHeight/Demo1">
      <template #tip>
        <!--单元格默认高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cssVarTableRowHeight')">
          <div>表格默认单元格高是根据 size 来调整，除此之外还可以通过 css 变量来灵活设置，可以精确到不同表格设置不同单元格默认高度。对于某些场景不希望设置固定高度只希望设置默认高度时就非常有用了。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
