<template>
  <div>
    <CodeLight path="table/editRender/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditRenderEvents')">
          <div>使用渲染器时，事件由 <ApiLink name="table" prop="edit-render" />.events 传入，如果渲染器有实现对应的事件则有效，否则无效</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
