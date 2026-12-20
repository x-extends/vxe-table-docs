<template>
  <div>
    <CodeLight path="vars/table/round/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="圆角">
          <div>可以通过 css 变量修改表格圆角的大小</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>原生滚动条的样式受限于浏览器支持情况，可以自行通过样式去修改</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="vars/table/round/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="纵向滚动条">
          <div>演示 <ApiLink name="table" /> 的纵向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="vars/table/round/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="横向滚动条与纵向滚动条">
          <div>演示 <ApiLink name="table" /> 的横向滚动条与纵向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
