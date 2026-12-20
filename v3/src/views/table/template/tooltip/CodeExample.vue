<template>
  <div>
    <CodeLight path="table/template/tooltip/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单元格提示模板">
          <div>单元格文本溢出提示模板，使用插槽 <ApiLink name="table" prop="header-tooltip" />、<ApiLink name="table" prop="tooltip" />、<ApiLink name="table" prop="footer-tooltip" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/template/tooltip/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="内容很多">
          <div>当内容很多时，还可以通过 <ApiLink name="table" prop="tooltip-config" />.<ApiLink name="table" prop="width" />、<ApiLink name="grid" prop="tooltip-config" />.<ApiLink name="grid" prop="height" />、<ApiLink name="table" prop="tooltip-config" />.<ApiLink name="table" prop="maxWidth" />、<ApiLink name="table" prop="tooltip-config" />.<ApiLink name="table" prop="maxHeight" /> 设置容器宽高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
