<template>
  <div>
    <CodeLight path="grid/base/border/Demo1">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridBaseBorder')">
          <div>通过设置 <ApiLink name="grid" prop="border" />=false|default 显示默认边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/border/Demo2">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseBorderD21')">
          <div>通过设置 <ApiLink name="grid" prop="border" />=true|full 显示完整边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/border/Demo3">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseBorderD31')">
          <div>通过设置 <ApiLink name="grid" prop="border" />=outer 显示外边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/border/Demo4">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseBorderD41')">
          <div>通过设置 <ApiLink name="grid" prop="border" />=inner 显示内边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/base/border/Demo5">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridBaseBorderD51')">
          <div>通过设置 <ApiLink name="grid" prop="border" />=none 隐藏边框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
