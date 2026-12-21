<template>
  <div>
    <CodeLight path="grid/custom/checkMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="禁用显示隐藏">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="checkMethod" /> 来控制是否允许勾选个性化设置的操作列</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/checkMethod/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/checkMethod/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="抽屉模式">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="mode" />='drawer' 以抽屉模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
