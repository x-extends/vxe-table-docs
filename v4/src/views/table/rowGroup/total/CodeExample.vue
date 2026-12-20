<template>
  <div>
    <CodeLight path="table/rowGroup/total/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="分组统计">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="showTotal" /> 显示分组统计</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/rowGroup/total/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分组统计值">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="totalMethod" /> 自定义分组统计值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
