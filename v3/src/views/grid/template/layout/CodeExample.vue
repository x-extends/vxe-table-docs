<template>
  <div>
    <CodeLight path="grid/template/layout/Demo1">
      <template #tip>
        <!--自定义布局模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTemplateLayout')">
          <div>通过自定义插槽模板自由组合表格各区域的内容，支持 form、toolbar、top、bottom、left、right、asideLeft、asideRight、pager 等插槽</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridTemplateLayoutD12')">
          <div><ApiLink name="grid" prop="form" />：自定义表单模板</div>
          <div><ApiLink name="grid" prop="toolbar" />：自定义工具栏模板</div>
          <div><ApiLink name="grid" prop="top" />：自定义顶部模板</div>
          <div><ApiLink name="grid" prop="bottom" />：自定义底部模板</div>
          <div><ApiLink name="grid" prop="left" />：自定义左边模板</div>
          <div><ApiLink name="grid" prop="right" />：自定义右边模板</div>
          <div><ApiLink name="grid" prop="asideLeft" />：自定义左侧模板</div>
          <div><ApiLink name="grid" prop="asideRight" />：自定义右侧模板</div>
          <div><ApiLink name="grid" prop="pager" />：自定义分页模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/layout/Demo2">
      <template #tip>
        <!--自定义布局模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTemplateLayoutD21')">
          <div>自定义布局，非常灵活任意组合布局，想怎么拼接就怎么拼接</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridTemplateLayoutD22')">
          <div>自定义布局由 3 部分组成的二维数组，[[头部], [主体+支持侧边栏], [尾部]]</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/layout/Demo3">
      <template #tip>
        <!--自定义布局模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTemplateLayoutD31')">
          <div>通过 <ApiLink name="grid" prop="layouts" /> 自定义布局，将区域分为左右两侧和中间内容区</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/layout/Demo4">
      <template #tip>
        <!--去掉左右两侧-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTemplateLayoutD41')">
          <div>通过 <ApiLink name="grid" prop="layouts" /> 自定义布局，去掉左右两侧区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
