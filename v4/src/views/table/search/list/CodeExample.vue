<template>
  <div>
    <CodeLight path="table/search/list/Demo1">
      <template #tip>
        <!--实现表格搜索-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSearchList')">
          <div>通过输入关键字过滤表格数据并高亮匹配内容，示例使用节流函数控制搜索频率</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
