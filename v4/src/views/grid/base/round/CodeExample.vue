<template>
  <div>
    <CodeLight path="grid/base/round/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="圆角">
          <div>圆角边框，通过设置 <ApiLink name="grid" prop="round" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/round/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="出现滚动条时">
          <div>开启圆角边框并出现滚动条时的效果，原生滚动条样式受浏览器支持限制，可通过样式自行修改</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>原生滚动条的样式受限于浏览器支持情况，可以自行通过样式去修改</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
