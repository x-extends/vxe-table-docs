<template>
  <div>
    <CodeLight path="grid/base/scrollStyle/Demo1">
      <template #tip>
        <!--滚动条样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseScrollStyle')">
          <div>重写默认的滚动条样式，可以自行根据不同浏览器的特性去做修改，简单示例如下</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridBaseScrollStyleD12')">
          <div>组件不支持改动原生滚动条，各种兼容性问题可自行实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
