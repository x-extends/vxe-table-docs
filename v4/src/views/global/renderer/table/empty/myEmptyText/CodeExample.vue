<template>
  <div>
    <CodeLight path="global/renderer/table/empty/myEmptyText/Demo1" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现一个空数据显示图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableMyEmptyText')">
          <div>演示在 <ApiLink name="table" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/empty/myEmptyText/Demo2" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableEmptyMyEmptyTextD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
