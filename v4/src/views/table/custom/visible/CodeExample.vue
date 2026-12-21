<template>
  <div>
    <CodeLight path="table/custom/visible/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="调整列显示隐藏">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="allowVisible" /> 允许在个性化面板中调整列的显示与隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/custom/visible/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="mode" />='modal' 以弹窗模式打开个性化设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
