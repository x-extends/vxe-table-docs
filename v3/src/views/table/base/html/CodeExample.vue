<template>
  <div>
    <CodeLight path="table/base/html/Demo1">
      <template #tip>
        <!--HTML 类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseHtml')">
          <div>设置 <ApiLink name="column" prop="type" />=<ApiLink name="column" prop="html" /> 显示为 HTML 标签，不支持和其他功能列共存，需要启用 <ApiLink name="table" prop="column-config" />.<ApiLink name="table" prop="useKey" /> 与 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="useKey" /></div>
        </vxe-tip>
        <!--动态渲染任意 HTML 是非常危险-->
        <vxe-tip status="error" :title="$t('app.compTips.tableBaseHtmlD12')">
          <div>动态渲染任意 HTML 是非常危险的，很容易导致 <a class="link" href="https://zh.wikipedia.org/wiki/%E8%B7%A8%E7%B6%B2%E7%AB%99%E6%8C%87%E4%BB%A4%E7%A2%BC">XSS</a> 攻击，请确保内容是可信的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
