<template>
  <div>
    <CodeLight path="table/custom/resizable/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="调整列宽">
          <div>通过 <ApiLink name="table" prop="custom-config" />.<ApiLink name="table" prop="allowResizable" /> 允许在个性化面板中调整列宽，仅支持弹窗模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
