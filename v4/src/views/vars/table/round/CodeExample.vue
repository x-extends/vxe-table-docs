<template>
  <div>
    <CodeLight path="vars/table/round/Demo1">
      <template #tip>
        <!--圆角-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cssVarTableRound')">
          <div>可以通过 css 变量修改表格圆角的大小</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.varsTableRoundD12')">
          <div>原生滚动条的样式受限于浏览器支持情况，可以自行通过样式去修改</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="vars/table/round/Demo2">
      <template #tip>
        <!--纵向滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.varsTableRoundD21')">
          <div>演示 <ApiLink name="table" /> 的纵向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="vars/table/round/Demo3">
      <template #tip>
        <!--横向滚动条与纵向滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.varsTableRoundD31')">
          <div>演示 <ApiLink name="table" /> 的横向滚动条与纵向滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
