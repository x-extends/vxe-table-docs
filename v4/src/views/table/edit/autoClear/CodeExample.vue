<template>
  <div>
    <CodeLight path="table/edit/autoClear/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="关闭自动清除编辑状态">
          <div>通过设置 <ApiLink name="table" prop="edit-config" />.<ApiLink name="table" prop="autoClear" /> 关闭默认的单元格清除激活行为</div>
        </vxe-tip>
        <vxe-tip status="error" title="手动模式清除激活">
          <div>如果设置为手动模式则不会自动关闭激活状态，需要手动调用 clearEdit 关闭编辑状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
