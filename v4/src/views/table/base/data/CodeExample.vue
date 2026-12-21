<template>
  <div>
    <CodeLight path="table/base/data/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="标准结构">
          <div>标准数据格式为对象数组，每行一个对象，通过 <ApiLink name="column" prop="field" /> 指定字段名取值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/data/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="深层结构">
          <div>通过 <code>userInfo.name</code>、<code>other[0].sex</code> 等路径读取深层字段，适用于数据嵌套层级较深的场景</div>
        </vxe-tip>
        <vxe-tip status="error" title="数据类型注意事项">
          <div>需要注意字段名的 "." 关键字，该关键字用于层深层结构的数据，层级越深越影响性能，具体取决于数据量大小</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/base/data/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="二维数组结构">
          <div>通过二维数组配置表头结构，支持多级表头与复杂的列组合</div>
        </vxe-tip>
        <vxe-tip status="error" title="不推荐的使用方式">
          <div>不建议被使用，局限性很大，必须设置唯一主键，通过设置 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="keyField" /> 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
