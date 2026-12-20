<template>
  <div>
    <CodeLight path="table/merge/column/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="将列进行合并">
          <div>通过设置 <ApiLink name="table" prop="merge-cells" />={ row: 第几行开始, col: 第几列开始, rowspan: 合并多少行, colspan: 合并多少列 } 配置合并规则</div>
        </vxe-tip>
        <vxe-tip status="error" title="重要提示">
          <div>需要注意，临时合并数据的影响，需要重新赋值临时合并</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
