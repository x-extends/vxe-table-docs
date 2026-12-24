<template>
  <div>
    <CodeLight path="table/base/filter/Demo1">
      <template #tip>
        <!--筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableBaseFilter')">
          <div>通过设置 <ApiLink name="column" prop="filters" /> 属性和 <ApiLink name="column" prop="filter-method" /> 方法可以开启列筛选功能，通过 <ApiLink name="column" prop="filter-multiple" />=false 设置为单选</div>
          <div>如果是服务端筛选，只需加上 <ApiLink name="table" prop="filter-config" />={<ApiLink name="table" prop="remote" />: true} 和 <ApiLink name="table" prop="filter-change" /> 事件就可以实现</div>
          <div>如果是动态数据可以通过 <ApiLink name="table" prop="setFilter" /> 方法更新</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.tableBaseFilterD12')">
          <div>当表格被放置在滚动条的容器中，可能会导致筛选面板被遮挡，可以通过设置 <ApiLink name="grid" prop="filter-config" />.<ApiLink name="grid" prop="transfer" /> 参数解决</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/filter/Demo2">
      <template #tip>
        <!--默认的筛选-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableBaseFilterD21')">
          <div>默认的筛选，通过 <ApiLink name="column" prop="checked" /> 属性设置默认的选中的选项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
