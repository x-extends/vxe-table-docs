<template>
  <div>
    <CodeLight path="table/base/round/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="圆角边框">
          <div>通过设置 <ApiLink name="table" prop="round" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/round/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="出现滚动条">
          <div>出现滚动条时</div>
        </vxe-tip>
        <vxe-tip status="error" title="原生滚动条的样式受限于浏览器支持情况">
          <div>原生滚动条的样式受限于浏览器支持情况，可以自行通过样式去修改</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
