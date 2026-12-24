<template>
  <div>
    <CodeLight path="grid/editRender/customRenser/myInput/Demo1">
      <template #tip>
        <!--实现输入框渲染器-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditRenderCustomRenserMyInput')">
          <div>通过 <ApiLink name="grid" prop="renderer-config" /> 定义局部渲染器，也可以 <vxe-link status="primary" :router-link="{name: 'GlobalRendererTableEditMyEditAmount'}">全局定义</vxe-link> 可复用渲染器</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
