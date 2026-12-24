<template>
  <div>
    <CodeLight path="grid/edit/beforeEdit/Demo1">
      <template #tip>
        <!--编辑之前拦截-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditBeforeEdit')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="beforeEditMethod" /> 编辑之前的方法，可以用来拦截当前是否允许编辑</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditBeforeEditD12')">
          <div>需要注意该方式是同步的，支持按键编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/beforeEdit/Demo2">
      <template #tip>
        <!--编辑之前拦截-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditBeforeEditD21')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="beforeEditAsyncMethod" /> 编辑之前的方法，可以用来异步拦截当前是否允许编辑</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridEditBeforeEditD22')">
          <div>需要注意该方式支持异步，不支持按键编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/beforeEdit/Demo3">
      <template #tip>
        <!--实现异步编辑拦截-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditBeforeEditD31')">
          <div>在单元格点击事件中模拟异步校验，校验不通过时阻止编辑，通过后调用 <ApiLink name="grid" prop="setEditCell" /> 打开编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/beforeEdit/Demo4">
      <template #tip>
        <!--实现异步编辑禁用-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditBeforeEditD41')">
          <div>在单元格点击事件中模拟异步校验，根据结果动态禁用编辑插槽中的输入控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
