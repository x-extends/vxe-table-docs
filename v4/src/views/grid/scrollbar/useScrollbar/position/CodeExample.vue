<template>
  <div>
    <CodeLight path="grid/scrollbar/useScrollbar/position/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示位置">
          <div>通过 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="xConfig" />.<ApiLink name="grid" prop="position" /> 和 <ApiLink name="grid" prop="scrollbar-config" />.<ApiLink name="grid" prop="yConfig" />.<ApiLink name="grid" prop="position" /> 设置滚动条显示位置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/scrollbar/useScrollbar/position/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="表尾数据">
          <div>设置滚动条显示位置的同时，通过 <ApiLink name="grid" prop="showFooter" /> 和 <ApiLink name="grid" prop="footerData" /> 显示表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
