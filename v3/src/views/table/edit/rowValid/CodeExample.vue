<template>
  <div>
    <CodeLight path="table/edit/rowValid/Demo1">
      <template #tip>
        <!--行校验-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditRowValid')">
          <div>通过调用 <ApiLink name="table" prop="validate" /> 函数校验数据，<ApiLink name="table" prop="edit-rules" /> 校验规则配置</div>
          <div><span class="red">（如果不指定数据，则默认只校验临时变动的数据，例如新增或修改...等）</span></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
