<template>
  <div>
    <CodeLight path="table/tree/icon/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="展开节点图标">
          <div>自定义展开节点图标，通过设置 <ApiLink name="table" prop="tree-config" />={<ApiLink name="table" prop="iconOpen" />, <ApiLink name="table" prop="iconClose" />} 局部替换默认的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/icon/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="更多自定义">
          <div>通过自定义单元格插槽渲染树节点图标，可完全自定义展开/收起图标的样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/icon/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="自定义图标">
          <div>还可以通过 <ApiLink name="table" prop="tree-config" />={<ApiLink name="table" prop="toggleMethod" />} 方法实现展开与关闭的细节处理，返回值用来决定是否允许继续执行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
