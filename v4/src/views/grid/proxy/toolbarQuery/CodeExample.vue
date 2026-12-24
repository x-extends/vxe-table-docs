<template>
  <div>
    <CodeLight path="grid/proxy/toolbarQuery/Demo1">
      <template #tip>
        <!--工具栏 - 查询-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxyToolbarQuery')">
          <div>通过 <ApiLink name="grid" prop="proxy-config" />.<ApiLink name="grid" prop="ajax" />.query 配置获取列表数据源，再通过 <ApiLink name="grid" prop="toolbar-config" />.<ApiLink name="grid" prop="refresh" /> 开启工具栏刷新按钮。刷新按钮会在点击后自动调用 ajax.query 并将数据进行渲染。</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridProxyToolbarQueryD12')">
          <div>内置功能 code：query（查询当前）、reload（重新加载，如果有分页，返回第一页）</div>
        </vxe-tip>
        <!--重要提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridProxyToolbarQueryD13')">
          <div>当点击刷新按钮时，默认会执行 reload 操作，如果需要 query 操作，可以设置 <ApiLink name="grid" prop="toolbar-config" />.<ApiLink name="grid" prop="refresh" />.code='query'；如果不希望自动调用 ajax.query 也可以分开，配置 <ApiLink name="grid" prop="toolbar-config" />.<ApiLink name="grid" prop="refresh" />.<ApiLink name="grid" prop="queryMethod" /> 自定义刷新方法。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
