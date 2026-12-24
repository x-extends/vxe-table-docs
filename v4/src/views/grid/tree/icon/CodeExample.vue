<template>
  <div>
    <CodeLight path="grid/tree/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeIcon')">
          <div>树的展开图标按钮由 <ApiLink name="grid" prop="tree-config" /> 和 column.<ApiLink name="column" prop="tree-node" /> 启用，当需要展开按钮图标时，可以通过 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="showIcon" /> 来全部显示或全部隐藏。还可以通过 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="visibleMethod" /> 来隐藏指定行的树展开图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/icon/Demo2">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeIconD21')">
          <div>自定义展开节点图标，通过设置 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="iconOpen" /> 和 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="iconClose" /> 局部替换默认的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/icon/Demo3">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeIconD31')">
          <div>还可以通过 <ApiLink name="grid" prop="tree-config" />={<ApiLink name="grid" prop="toggleMethod" />} 方法实现展开与关闭的细节处理，返回值用来决定是否允许继续执行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
