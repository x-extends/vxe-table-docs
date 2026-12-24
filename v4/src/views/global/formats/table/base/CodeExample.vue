<template>
  <div>
    <CodeLight path="global/formats/table/base/Demo1" :extra-imports="['./demo1.table.formats.ts']">
      <template #tip>
        <!--单元格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalFormatsTableBase')">
          <div>演示在 <ApiLink name="table" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/formats/table/base/Demo2" :extra-imports="['./demo1.table.formats.ts']">
      <template #tip>
        <!--Grid 使用方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalFormatsTableBaseD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
