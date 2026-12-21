<template>
  <div>
    <CodeLight path="grid/custom/template/bottom/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义底部模板">
          <div>通过插槽 customBottom 自定义弹窗底部区域内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/bottom/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/template/bottom/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="抽屉模式">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='drawer' 以抽屉模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
