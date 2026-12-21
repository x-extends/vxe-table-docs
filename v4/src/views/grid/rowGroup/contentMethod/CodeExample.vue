<template>
  <div>
    <CodeLight path="grid/rowGroup/contentMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义分组内容">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="contentMethod" /> 自定义分组内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/contentMethod/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示分组统计">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="showTotal" /> 显示分组统计，并通过 contentMethod、totalMethod 自定义分组内容与统计内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
