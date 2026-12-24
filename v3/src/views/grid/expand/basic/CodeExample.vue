<template>
  <div>
    <CodeLight path="grid/expand/basic/Demo1">
      <template #tip>
        <!--基础使用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExpandBasic')">
          <div>通过 <ApiLink name="column" prop="type" />='expand' 给列指定为展开类型，配置插槽 content 自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/expand/basic/Demo2">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExpandBasicD21')">
          <div>开启表格边框，展示带边框的展开行效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
