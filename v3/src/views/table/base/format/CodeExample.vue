<template>
  <div>
    <CodeLight path="table/base/format/Demo1">
      <template #tip>
        <!--格式化内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseFormat')">
          <div>局部自定义 <ApiLink name="column" prop="formatter" />、<ApiLink name="column" prop="header-formatter" />、<ApiLink name="column" prop="footer-formatter" /> 格式化内容</div>
        </vxe-tip>
        <!--格式化触发时机-->
        <vxe-tip status="error" :title="$t('app.compTips.tableBaseFormatD12')">
          <div>
            <ApiLink name="column" prop="formatter" /> 只会在对应的 <ApiLink name="column" prop="field" /> 值发生改变时触发格式化，如果想要多字段关联变化请使用 自定义模板
          </div>
          <div>
            <ApiLink name="column" prop="header-formatter" /> 只会在对应的 <ApiLink name="column" prop="title" /> 值发生改变时触发格式化，如果想要多字段关联变化请使用 自定义模板
          </div>
          <div>
            <ApiLink name="column" prop="footer-formatter" /> 只会在对应的 <ApiLink name="column" prop="field" /> 值发生改变时触发格式化，如果想要多字段关联变化请使用 自定义模板
          </div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/format/Demo2" :extra-imports="['./demo2.format.ts']">
      <template #tip>
        <!--全局格式化内容-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseFormatD21')">
          <div>全局格式化内容，使用 formatter 添加格式函数，会在渲染的时候自动调用</div>
        </vxe-tip>
        <!--用于实现业务中统一的格式化处理-->
        <vxe-tip status="success" :title="$t('app.compTips.tableBaseFormatD22')">
          <div>用于实现业务中统一的格式化处理，这对于很多场景非常有用，减少很多不必要的重复代码</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
