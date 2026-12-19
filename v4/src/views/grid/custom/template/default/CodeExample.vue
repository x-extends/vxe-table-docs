<template>
  <div>
    <CodeLight path="grid/custom/template/default/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义默认模板">
          <div>通过插槽 customDefault 自定义弹窗默认区域内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/default/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>弹窗模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/default/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="抽屉模式">
          <div>抽屉模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
