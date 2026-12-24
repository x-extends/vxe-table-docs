<template>
  <div>
    <CodeLight path="grid/menu/loading/Demo1" preview-path="/resource/docsImg/table_menu_loading.gif">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridMenuLoading')">
          <div>右键菜单加载中，通过 <ApiLink name="grid" prop="visibleMethod" /> 和 <ApiLink name="grid" prop="loading" /> | <ApiLink name="grid" prop="disabled" /> | <ApiLink name="grid" prop="visible" /> 属性来控制菜单选项的异步禁用与显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
