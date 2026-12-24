<template>
  <div>
    <CodeLight path="table/base/border/Demo1">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseBorder')">
          <div>通过设置 <ApiLink name="table" prop="border" />=false|default 显示默认边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/border/Demo2">
      <template #tip>
        <!--完整边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseBorderD21')">
          <div>通过设置 <ApiLink name="table" prop="border" />=true|full 显示完整边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/border/Demo3">
      <template #tip>
        <!--外边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseBorderD31')">
          <div>通过设置 <ApiLink name="table" prop="border" />=outer 显示外边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/border/Demo4">
      <template #tip>
        <!--内边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseBorderD41')">
          <div>通过设置 <ApiLink name="table" prop="border" />=inner 显示内边框</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/border/Demo5">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseBorderD51')">
          <div>通过设置 <ApiLink name="table" prop="border" />=none 隐藏边框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
