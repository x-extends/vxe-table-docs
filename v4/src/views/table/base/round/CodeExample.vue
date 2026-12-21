<template>
  <div>
    <CodeLight path="table/base/round/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="圆角边框">
          <div>通过设置 <ApiLink name="table" prop="round" /> 开启圆角边框，需配合 <ApiLink name="table" prop="border" /> 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/round/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="出现滚动条">
          <div>开启圆角边框并出现滚动条时的效果，原生滚动条样式受浏览器支持限制，可通过样式自行修改</div>
        </vxe-tip>
        <vxe-tip status="error" title="原生滚动条的样式受限于浏览器支持情况">
          <div>原生滚动条的样式受限于浏览器支持情况，可以自行通过样式去修改</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
