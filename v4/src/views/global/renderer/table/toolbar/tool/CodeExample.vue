<template>
  <div>
    <CodeLight path="global/renderer/table/toolbar/tool/Demo1" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现右侧工具按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableToolbarTool')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/toolbar/tool/Demo2" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableToolbarToolD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
