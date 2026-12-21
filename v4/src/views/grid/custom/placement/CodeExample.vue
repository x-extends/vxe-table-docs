<template>
  <div>
    <CodeLight path="grid/custom/placement/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义弹出位置">
          <div>左上角，通过 placement 设置弹出面板位置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="右上角">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="placement" />='top-right' 将个性化面板显示在右上角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="左下角">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="placement" />='bottom-left' 将个性化面板显示在左下角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="右下角">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="placement" />='bottom-right' 将个性化面板显示在右下角</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo5">
      <template #tip>
        <vxe-tip status="primary" title="自定义弹出位置">
          <div>左边，当设置为左边时，会自动铺满表格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/custom/placement/Demo6">
      <template #tip>
        <vxe-tip status="primary" title="自定义弹出位置">
          <div>右边，当设置为右边时，会自动铺满表格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
